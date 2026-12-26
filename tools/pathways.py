"""Check both the two-question shortcut and the evidence it leaves in the real UI."""
from playwright.sync_api import sync_playwright
from exercise_all import BASE, local
from datetime import datetime,timezone

BATCH=r"""
([start,end,width])=>{
  const select=(name)=>document.querySelector(name)
  const click=(name)=>{const b=select(name);if(!b || b.disabled)throw Error('inactive '+name+' '+location.hash);b.click()}
  const quest=(name)=>click('[data-quest="'+name+'"]')
  const act=(name)=>click('[data-act="'+name+'"]')
  const guard=(result,why)=>{if(!result)throw Error(location.hash+' '+why)}
  const reply=(q,ok=true)=>{
    if(q.type==='pick')quest('pick'+flowRow().order.indexOf(ok?0:1))
    else {
      const f=select('#questField')
      f.value=ok?String(q.ans):String(Math.abs(q.ans)*10+910)
      f.dispatchEvent(new Event('input',{bubbles:true}))
    }
    quest('answer')
  }
  let checks=0
  for(const s of skills.slice(start,end)){
    const tag=s.id
    const coach=modelCoaches[tag]
    guard(coach && coach.first && coach.check?.claim && coach.check?.reason && typeof coach.check.right==='boolean','coach content '+tag)
    const set=[...s.qs,s.transfer]
    guard(set.every(q=>learningHints(q).length===2 && learningHints(q).every(h=>h.length>=5)),'hints '+tag)
    guard(set[0].type!=='written' && set[2].type!=='written','need objective placement')
    const historyBefore=db.history.length
    jump('lesson/'+tag+'/peer',true)
    guard(!select('#classProof').hidden && select('.peer-question').open,'peer visible')
    act('peer:'+tag+':'+Number(!coach.check.right))
    guard(select('.peer-reply.wrong') && evidence(s).peer.miss===1,'peer feedback')
    act('peer:'+tag+':reset')
    act('peer:'+tag+':'+Number(coach.check.right))
    guard(select('.peer-reply.right') && evidence(s).peer.tries===2,'peer correction')
    islandMath.typeset(select('.first-move'))
    islandMath.fit()
    guard(document.documentElement.scrollWidth<=innerWidth+1,'overflow in lesson '+width)
    const d=modelDecisions[tag]
    guard(d&&d.labels.length===5&&d.labels.every(Boolean)&&new Set(d.choices).size===3&&d.reasons.every(Boolean),'decisions')
    guard(d.prerequisites.every(id=>id!==tag&&bySkill[id]?.sub===s.sub),'prerequisites '+tag)
    guard(d.launch.length===3 && d.launch.every(i=>Number.isInteger(i)&&set[i])&&d.launch[0]<4,'missing next question '+tag)
    const base=d.launch[0], apply=d.launch[1]
    guard(afterDecision(s,true).q.level===base,'wrong recovery '+tag)
    if(apply!==4)guard(afterDecision(s,false).q.level===apply,'wrong next '+tag)
    for(const choice of [2,1,0]){
      if(choice===2) jump(decisionRoute(s.id),true)
      else act('newDecision:'+tag)
      const snapshot=db.drills[tag]
      guard(!select('#decisionAnswer').innerText && select('.forecast-options [data-forecast]'),'before choice')
      click('[data-forecast="'+choice+'"]')
      guard(snapshot.pick===choice && evidence(s).decision.pick===choice,'saved')
      if(choice===1) render()
      const node=select('#decisionAnswer')
      islandMath.typeset(node)
      guard(islandMath.source(node).includes(d.reasons[choice]),'missing feedback '+choice)
      guard(!select('.forecast-options [data-forecast]:enabled'),'repeat')
      if(choice===1) act('decisionDiagram')
      guard(document.documentElement.scrollWidth<=innerWidth+1,'decision width '+width)
      act('decisionNext:'+tag)
      guard(snapshot.pos===1&&select('.decision-recommend')&&snapshot.answers[0]===choice,'score')
      const goal=afterDecision(s,!!choice).q
      guard(goal!==s.transfer && select('.decision-recommend [data-act="retry:'+goal.key+'"]'),'early transfer or wrong practice '+tag)
      guard(pendingChecks().some(r=>r.method==='decision'&&r.s===s)===!!choice,'correction')
      if(choice===2){
        jump('errors/checks/'+s.sub,true)
        click('#checkAgain [data-forecast="0"]')
        guard(!pendingChecks().some(r=>r.method==='decision'&&r.s===s),'retry in notebook')
        jump(decisionRoute(s.id),true)
      }
    }
    guard(validDrills(db.drills) && evidence(s).decision.tries===4 && evidence(s).decision.miss===2,'attempts')
    jump(tripRoute(s,1,0),true)
    click('.challenge-shortcut button')
    guard(args[1]==='6' && args[2]==='1' && db.history.length===historyBefore,'jump')
    const remedial=checks===0
    if(remedial) {
      quest('hint')
      reply(set[0],false)
      guard(document.querySelectorAll('.quest-response .primary').length===1 &&
        select('.quest-response .primary').dataset.quest==='adjust','competing actions on a missed check')
      quest('show')
      guard(!won(set[0]) && placementStatus(s).flags[0]===-1,'hint counted')
    } else reply(set[0])
    act('checkNext:'+tag+':2')
    guard(args[2]==='3' && placementStatus(s).target===2,'target')
    reply(set[2])
    if(remedial){
      guard(!placementStatus(s).passed && tripNext(s)!==7,'bypassed after a hint')
      guard(select('.quest-response .primary').dataset.act==='checkNext:'+tag+':0','retry the outstanding check')
      act('checkNext:'+tag+':0')
      guard(!flowRow().help && !flowRow().value,'scaffold retained')
      reply(set[0])
    }
    guard(placementStatus(s).passed && tripNext(s)===7 && !mastered(s),'verification failed')
    guard(done(s)===2 && db.history.length===historyBefore+(remedial?3:2),'double count')
    guard(!select('.quest-response button[data-quest="retry"]') && select('.quest-response .primary'),'wrong next step')
    guard(document.documentElement.scrollWidth<=innerWidth+1,'verification layout')
    guard(validInsights(db.insights) && validVoyages(db),'invalid backup')
    checks++
  }
  return checks
}
"""

def run(p):
    p.set_default_timeout(8000)
    p.set_default_navigation_timeout(85000)
    errors=[]
    p.on("pageerror",lambda e:errors.append(str(e)))
    p.route('**/*',lambda r:local(r) if r.request.url.startswith(BASE) else r.abort())
    p.clock.set_fixed_time(datetime(2026,10,1,6,tzinfo=timezone.utc))
    p.goto(BASE)
    js=p.evaluate
    ids=js("skills.map(s=>s.id)")
    assert len(ids)==161
    checked=0
    for start in range(0,len(ids),8):
        width=[320,390,768,1210][start//8%4]
        p.set_viewport_size({'width':width,'height':870})
        checked+=js(BATCH,[start,start+8,width])
        assert not errors,errors[:3]
        assert not js('islandMath.errors.slice(0,3)')
        if start%40==0: print('Checked',checked,flush=True)
    js("""()=>{
      db.scope.P='first'
      jump('exams/P/first')
      document.querySelector('[data-forecast="0"]').click()
      db.scope.P='only-P18'
      save()
      render()
      if(!db.drills['P~only-P18'].ids.every(id=>id.startsWith('P18-')))throw Error('leaked scope')
      db.scope.P='first'
      save()
    }""")
    p.reload()
    assert js("validDrills(db.drills) && db.drills[drillKey('P')].pick===0 && document.querySelector('#decisionAnswer .change-response')!=null")
    assert not js("validDrills({'P~first':{...db.drills['P~first'],ids:['P18-1']}})")
    assert js("skills.every(s=>placementStatus(s).passed && !complete(s)) && validInsights(db.insights)")
    assert not js("validInsights({'P01-1':{placement:{day:0,base:[0,'a']}}})")
    assert not errors,errors[:3]
    print('PASS',checked,'lessons, peer decisions, placement, assisted retakes, independent scores and restored progress.')

if __name__=='__main__':
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
        try: run(b.new_page(viewport={'width':390,'height':844}, reduced_motion='reduce'))
        finally: b.close()
