"""Exercise the evidence projection, recommendations, and time budgets in the student UI."""
from datetime import datetime, timedelta, timezone
from playwright.sync_api import sync_playwright
from exercise_all import BASE,local

TIMES=r"""sub=>{
  db=initial()
  db.subject=sub
  const scopes=['first','main','comp',...mainChapters(sub).flatMap(ch=>[ch.code,'only-'+ch.code])]
  let count=0
  for(const scope of scopes){
    db.scope[sub]=scope
    const pool=scopeTopics()
    for(const phase of Object.keys(studyPhases)){
      for(const time of studyBudgets.filter(Boolean)){
        assignStudyPlan(phase,time)
        const now=dayPlan()
        if(!validDirection(db.direction)||!now?.rows.length||now.total>time||!now.next)throw Error(scope+' '+phase+' '+time+' '+JSON.stringify(db.direction))
        for(const row of now.rows){
          if(!sessionAction(row)||!row.title||!row.act||row.title.includes('undefined')||!pool.has(row.s.id))throw Error(scope+' '+phase+' wrong inclusion')
          const reason=sessionReason(row)
          if(!reason||/NaN|undefined|\[object/.test(reason)||reason.length>75)throw Error(row.s.id+' '+reason)
          if(!Object.hasOwn(handlers,row.act.split(':')[0]))throw Error(row.act)
          if(row.kind==='practice'&&row.act.endsWith('_4'))throw Error('early transfer')
        }
        count++
      }
    }
  }
  return count
}"""
PROFILE=r"""([a,b])=>{
  const need=(v,id)=>{if(!v)throw Error(id)}
  for(const s of skills.slice(a,b)){
    db.subject=s.sub
    const label=s.id
    const before=JSON.stringify(db)
    const empty=evidenceFor(s)
    need(!empty.issues&&empty.last===-Infinity,label+' no history')
    handlers.ability(s.id)
    const dialog=$('modal')
    const all=[...dialog.querySelectorAll('details')]
    for(const d of all)d.open=true
    need(dialog.open&&dialog.querySelectorAll('.ability-rows .ability-row').length===5,label+' components')
    need(dialog.scrollWidth<=dialog.clientWidth+1,label+' width '+innerWidth)
    need(!dialog.innerText.includes('undefined')&&!dialog.innerText.includes('NaN'),label+' labels')
    for(const b of dialog.querySelectorAll('[data-act]'))need(Object.hasOwn(handlers,b.dataset.act.split(':')[0]),label+' '+b.dataset.act)
    need(before===JSON.stringify(db),label+' opening a profile must be passive')
    closePop()
    for(const q of s.qs)record(q,false,false,45,'mission',{attempt:1,skip:false,response:'0'})
    record(s.qs[0],true,false,33,'lesson')
    record(s.qs[1],true,true,32,'lesson')
    const summary=evidenceFor(s)
    need(summary.mistakes.length===3&&done(s)===1&&summary.next===today()+1,label+' grading')
    need(nextForSkill(summary).act==='retry:'+s.qs[1].key,label+' assisted')
    need(!canTarget(s,s.transfer),label+' transfer')
    const leaves=guideByLesson(s.id)
    if(leaves.length){
      const a=leaves[0]
      markLeaf(a,a.task.key?0:1,true)
      need(evidenceFor(s).other.some(c=>c.leaf===a),label+' handbook')
      markLeaf(a,a.task.key,true)
    }
    markDecision(s,'decision',2)
    need(evidenceFor(s).issues===4&&done(s)===1,label+' short decision')
    markDecision(s,'decision',0)
    need(evidenceFor(s).issues===3&&done(s)===1,label+' decision retry')
    const paper=topicStats[s.id].items.find(item=>item.ids[0]===s.id&&answerLetters(item))
    if(paper){
      db.originals[paper.key]={day:today(),last:'',miss:1,correct:false,due:today()+1}
      need(evidenceFor(s).issues===4,label+' source issue')
      for(const id of paper.ids.slice(1))need(!evidenceFor(bySkill[id]).wrongSources.includes(paper),label+' secondary tag')
      delete db.originals[paper.key]
    }
    handlers.ability(s.id)
    for(const d of dialog.querySelectorAll('details'))d.open=true
    need(dialog.scrollWidth<=dialog.clientWidth+1,label+' after activity')
    need(dialog.querySelectorAll('.ability-rows .retry').length===3,label+' status')
    closePop()
  }
}"""
def verify(browser):
    p=browser.new_page(viewport={'width':390,'height':844},reduced_motion='reduce')
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.route('**/*',lambda r:local(r) if r.request.url.startswith(BASE) else r.abort())
    day=datetime(2026,10,1,7,tzinfo=timezone.utc)
    p.clock.set_fixed_time(day)
    p.set_default_timeout(9000)
    p.goto(BASE,timeout=90000)
    js=p.evaluate
    for sub in ('P','C'):
        n=js(TIMES,sub)
        print('PASS',sub,n,'plans, all chapter boundaries, six phases and all six durations',flush=True)
    js('db=initial();save();jump("home")')
    for i in range(0,161,8):
        p.set_viewport_size({'width':[320,390,768,1210][(i//8)%4],'height':850})
        js(PROFILE,[i,i+8])
        assert not errors,errors[:2]
    assert not js('islandMath.errors.length')
    print('PASS 161 profiles across four widths',flush=True)
    js("""()=>{
      for(const s of skills.filter(mainline)) {
        db=initial()
        db.subject=s.sub
        db.scope[s.sub]='only-'+s.code
        db.traveler.minutes=30
        const start=()=>newSession(lessonPlan().filter(r=>r.s===s))
        db.direction[s.sub]={phase:'school',plan:start()}
        insight(s).placement={day:today(),base:[0,0]}
        for(const q of [s.qs[0],s.qs[2]])record(q,true,false,22,'mission')
        const live=dayPlan()
        const basics=r=>['lecture','observe','derive','model','decide','guide'].includes(r.kind)
        if(!live?.optional.length||live.rows.some(basics)||!live.next||live.done!==2||tripDone(s,5))
           throw Error('live validation '+s.id+' '+JSON.stringify(db.direction[s.sub]))
        const fresh=start()
        if(fresh.steps.some(basics)||fresh.steps.some(r=>r.kind==='practice'&&r.level===4))
          throw Error('repeated basics '+s.id)
        record(s.qs[1],false,false,10,'mission')
        const retry=sessionPart(start().steps[0])
        if(retry.q!==s.qs[1]||!sessionReason(retry).includes(partName(s.qs[1])))throw Error('gap suppressed '+s.id)
        record(s.qs[1],true,false,32,'mission')
        if(sessionReason(retry).includes('答错过'))throw Error('stale reason '+s.id)
      }
    }""")
    print('PASS verified shortcuts, real gaps and reasons after independent corrections',flush=True)
    js('db=initial();save();jump("home")')
    p.click('.choose-range')
    p.click('.study-options summary')
    p.select_option('#studyMinutes','15')
    p.click('[data-act="saveScope"]')
    assert js("dayPlan().total<=15 && validDirection(db.direction) && studyBudget('P')===15 && studyBudget('C')===0")
    saved=js("JSON.stringify(db.direction.P)")
    p.click('.choose-range')
    assert not p.locator('#studyMinutes').is_visible()
    assert p.inner_text('#studySummary')=='15 分钟'
    p.click('.study-options summary')
    p.select_option('#studyMinutes','5')
    p.click('#modal [aria-label="关闭"]')
    assert js("JSON.stringify(db.direction.P)") == saved
    p.click('.hero .open-today')
    p.click('#modal .primary')
    assert js("route==='lesson' && dayPlan().next.kind==='lecture' && !db.history.length")
    p.click('.reading-nav [data-act="readPart:tryIt"]')
    p.click('#tryIt .class-choice[data-act$=":0"]')
    assert js("dayPlan().next.kind==='lecture' && dayPlan().done===0 && !db.history.length")
    p.click('#classReply [data-act="revisitClass"]')
    p.click('#backToQuiz')
    p.click('#tryIt .class-choice[data-act$=":1"]')
    assert p.locator('#classReply.class-right').is_visible()
    assert js("dayPlan().next.kind==='practice'")
    assert js("dayPlan().done===1 && db.history.length===0")
    p.reload()
    assert js("dayPlan().done===1")
    js("jump('home')")
    p.click('.choose-range')
    p.click('[data-act="saveScope"]')
    assert js("JSON.stringify(db.direction.P)") == saved
    assert js("dayPlan().done===1")
    js("jump('lesson/C06-2/worked')")
    p.click('.attempt-steps summary')
    p.fill('#working','Zn − 2e⁻')
    p.reload()
    assert p.input_value('#working')=='Zn − 2e⁻'
    p.click('.class-after > summary')
    p.click('[data-act="ability:C06-2"]')
    p.click('#modal [data-act="retry:C06-2_1"]')
    assert js("flowFromURL(...args).spot===1 && !flowRow().help")
    p.clock.set_fixed_time(day+timedelta(days=1))
    assert js("dayPlan()===null && studyBudget()===0")
    assert not js("validDirection({P:{phase:'unknown'}})||validScratch({'P01-1':{working:42}})||validHands({'P01-1':{data:{x:'<a>'}}})")
    assert not errors,errors[:4]
    print('PASS timed handoff, draft, reload and passive profile navigation')
    p.close()

if __name__=='__main__':
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
        try:verify(b)
        finally:b.close()
