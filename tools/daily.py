"""Coverage of daily suggestions, history, late reviews and return to unfinished study."""
import json
import os
import sys
from datetime import datetime,timedelta,timezone
from playwright.sync_api import sync_playwright
from exercise_all import BASE,local
from pairs import INSTALL


PLAN = r"""()=>{
 const {need}=pairQA
 let plans=0
 for(const sub of ['P','C']){
  db=initial()
  db.subject=sub
  for(const ch of mainChapters(sub)){
    db.scope[sub]=ch.code
    db.answers={}
    db.history=[]
    const set=rangeSkills(sub)
    for(const n of dailyLimits){
      const a=dailyPractice(n), b=dailyPractice(n)
      need(a.length>0&&a.length<=n,'limit '+ch.code)
      need(a.every(({q},i)=>q===b[i].q&&q.level<2),'new learner '+ch.code)
      need(a.every(({q})=>set.includes(q.s)),'out of school scope')
      need(new Set(a.map(x=>x.q)).size===a.length,'duplicates')
      plans++
    }
    const last=set.at(-1), q=last.qs[0]
    record(q,false,false,9,'lesson')
    need(dailyPractice(3)[0].q===q,'weakness '+ch.code)
    const t=stat(q)
    t.first=today()-6
    need(!dailyPractice(10).some(x=>x.q.level===4),'early transfer')
    t.first--
    need(dailyPractice(3)[0].q===last.transfer,'transfer '+ch.code)
    for(const s of set)for(const p of s.qs)record(p,true,false,19,'lesson')
    need(dailyPractice(10).every(x=>x.q===last.transfer),'same day repeats')
    record(last.transfer,true,false,21,'due')
    need(!dailyPractice(10).length,'completed')
    plans+=4
  }
 }
 db=initial()
 save()
 return plans
}"""

COUNTS = r"""sub=>{
 const {need,one,act,width}=pairQA
 db=initial()
 db.subject=sub
 save()
 jump('log/'+sub)
 const first=rangeSkills()[0],id=first.id,l=guidePracticeSet()[0]
 const assertCounts=(n,voice=0)=>{
   const row=activitySummary().at(-1)
   need(row.total===n&&row.voice===voice,'counts '+n+' vs '+JSON.stringify(row))
 }
 assertCounts(0)
 const q=first.qs[0]
 record(q,false,false,11,'lesson')
 record(first.qs[1],true,false,18,'lesson')
 const sheet=newSheet('mix-'+sub,sub)
 sheet.keys.forEach((k,i)=>{if(i===1)sheet.answers[i]=answerLetters(pastItems[k])})
 gradeSheet(sheet)
 const n=sheet.keys.length
 need(activitySummary().at(-1).kinds.sheet.join()===n+',1','sheet score')
 assertCounts(n+2)
 gradeSheet(sheet)
 assertCounts(n+2)
 const pair=comparisons[id]
 jump('pairs/'+sub+'/'+id)
 one('#choice0 [data-forecast="1"]').click()
 one('#choice0 [data-forecast="2"]').click()
 assertCounts(n+2)
 one('#choice1 [data-forecast="0"]').click()
 one('#choice2 [data-forecast="0"]').click()
 need(activitySummary().at(-1).kinds.pair.join()==='3,2','pair score')
 correctComparison(pair,0,0)
 assertCounts(n+6)
 jump('handbook/'+sub+'/'+l.id)
 one('[data-forecast="1"]').click()
 assertCounts(n+7)
 const file=Object.values(caseFiles).find(x=>x.sub===sub)
 jump('cases/'+sub+'/'+file.id)
 const {r}=liveCase
 r.draft[file.tasks[0].key]=0
 caseLock(file,r,0)
 caseLock(file,r,0)
 saveCase()
 assertCounts(n+8)
 const lab=experimentsList.findIndex(([code])=>code[0]===sub)
 jump('lab/experiment/'+lab)
 one('#benchChallenge [data-forecast="'+benchChecks[lab].key+'"]').click()
 saveRecall('lesson',id,2)
 probeRecord(changes[id],5,grounds[id].key)
 assertCounts(n+10,1)
 jump('home')
 need(islandMath.source(one('.hero h1')).includes(file.title.slice(0,10)),'case resume')
 need(+one('.stats strong').textContent===n+10,'home total')
 need(correctionCount()===1+n-1+1,'pending corrections')
 act('corrections')
 need(document.querySelectorAll('#modal .log-action').length===3,'three correction groups')
 closePop()
 act('go:log/'+sub)
 need(one('.log-kinds').childElementCount===9,'breakdown')
 need(validActivity(db.activity),'valid history')
 need(!validActivity({'P1-test':[0,0]})&&!validActivity({'P999-sheet':[2,3]})&&!validActivity({'P222-lab':[1,0,-1]}),'malformed')
 const backup=structuredClone(db.activity)
 db.activity={}
 assertCounts(n+3)
 markLeaf(l,0,true)
 need(activitySummary().at(-1).kinds.guide.join()==='2,1','migration')
 db.activity=backup
 for(const path of ['home','log/'+sub]){
   jump(path)
   width()
 }
 const snap=activitySummary().at(-1)
 need(!activitySummary(sub==='P'?'C':'P').at(-1).total,'subject')
 save()
 return snap
}"""

RESUME = r"""()=>{
 const {need,one,act,width}=pairQA
 db=initial()
 save()
 jump('handbook/P')
 act('guideQuick')
 act('guideSkip')
 jump('home')
 need(one('.hero button').dataset.act==='go:recite/P','return to handbook')
 one('.hero button').click()
 need(db.recitals.P.picks[0]===-1,'skip persisted')
 jump('expedition/P')
 one('[data-forecast]').click()
 jump('pairs/P/P14-2')
 one('#choice1 [data-forecast="1"]').click()
 jump('sheet/P/mix-P')
 act('sheetPick:A')
 jump('home')
 const list=activeStudy()
 need(list.length===4,'resumable '+JSON.stringify(list))
 need(list.some(x=>x.act==='go:pairs/P/P14-2'),'pair')
 need(list.some(x=>x.act==='go:expedition/P'),'expedition')
 one('.hero button').click()
 need(route==='sheet'&&liveSheet.r.answers[0]==='A','return to sheet')
 jump('log/P')
 act('dailyCount:3')
 need(dailyChoices.length===3,'3')
 act('dailyStart')
 need(currentRun().mode==='daily'&&!currentRun().deferred,'immediate')
 act('skip')
 act('leave')
 need(one('.hero button').dataset.act==='resume','resume immediate')
 act('resume')
 act('next')
 act('skip')
 act('next')
 act('skip')
 act('finish')
 jump('log/P')
 act('dailyCount:10')
 $('dailyDelayed').checked=true
 act('dailyStart')
 need(currentRun().deferred&&currentRun().mode==='daily'&&currentRun().keys.length===10,'delayed')
 const summary=paperOverview(currentRun())
 need(summary.answered===0,'blank')
 return JSON.stringify(currentRun().keys)
}"""

LAYOUT = r"""w=>{
 const {need,one,act,width}=pairQA
 jump('home')
 width()
 jump('log/P')
 for(const details of document.querySelectorAll('#app details'))details.open=true
 width()
 const now=today()
 for(const n of [1,15,27,0]){
   act('chooseDay:'+(now-n))
   need(one('.day-cell[aria-pressed=true]').dataset.act==='chooseDay:'+(now-n),'calendar')
   width()
 }
 for(const n of [3,6,10]){
   act('dailyCount:'+n)
   need(dailyChoices.length===n,'limit '+n)
   one('#dailyPool details').open=true
   width()
 }
 const icon=one('.log-kinds svg')
 need(!icon||icon.getAttribute('viewBox'),'missing icon')
}"""


def run(browser,url):
    errors=[]
    ctx=browser.new_context(viewport={'width':1024,'height':780},reduced_motion='reduce')
    if url==BASE:
        ctx.route(BASE+'**',local)
    p=ctx.new_page()
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.set_default_timeout(8000)
    p.goto(url,timeout=90000)
    js=p.evaluate
    def act(cmd):
        p.locator('[data-act="'+cmd+'"]:visible').first.click()
    js(INSTALL)
    print('PASS',js(PLAN),'daily selections and boundaries',flush=True)
    for s in 'PC':
        a=js(COUNTS,s)
        p.reload()
        js(INSTALL)
        assert js('activitySummary().at(-1)')==a
    print('PASS counts, calendar, migration, grades and corrections in both subjects',flush=True)
    keys=js(RESUME)
    p.reload()
    js(INSTALL)
    assert js('currentRun().keys')==json.loads(keys)
    for w in [320,355,375,421,500,575,680,730,731,760,761,862,995,1100,1280]:
        p.set_viewport_size({'width':w,'height':800})
        js(LAYOUT,w)
    act('dailyPrint')
    assert p.locator('#modal[open]').count()==1
    act('close')
    act('settings')
    with p.expect_download() as dl:
        act('backup')
    backup=dl.value.path()
    orig=json.loads(backup.read_text())['data']
    act('close')
    js("db=initial();save();jump('home')")
    act('settings')
    with p.expect_file_chooser() as box:
        act('restore')
    box.value.set_files(backup)
    with p.expect_navigation():
        act('applyBackup')
    assert js('db.activity')==orig['activity']
    assert js('db.runs.P.keys')==orig['runs']['P']['keys']
    print('PASS active tasks, daily print, 15 widths, keyboard-ready buttons, deferred reload and restore',flush=True)
    start=datetime(2027,1,28,6,tzinfo=timezone.utc)
    p.clock.set_fixed_time(start)
    js("db=initial();save();jump('home')")
    key=js("newSheet('mix-P','P').keys[0]")
    for day,wait in [(0,1),(1,3),(2,2),(3,1),(4,7),(10,1),(11,14),(25,30),(28,27),(55,30)]:
        p.clock.set_fixed_time(start+timedelta(days=day))
        js("""([key,wait])=>{
           const s=rangeSkills()[0], q=s.qs[0]
           for(let i=0;i<2;i++){
             record(q,true,false,3,'daily')
             saveRecall('lesson',s.id,2)
             const r=newSheet('one-'+key,'P')
             r.answers[0]=answerLetters(pastItems[key])
             gradeSheet(r)
             for(const row of [db.memory[s.id],stat(q),db.originals[key]]){
               if(row.due!==today()+wait)throw Error('interval '+JSON.stringify(row))
             }
           }
           const stats=activitySummary()
           if(stats.at(-1).total!==4||stats.at(-1).voice!==2)throw Error('day counts')
        }""",[key,wait])
    assert js("Object.keys(db.activity).every(k=>parseInt(k.slice(1))>today()-35)")
    print('PASS early and same-day repeats through day 55, 35-day compaction',flush=True)
    end=start+timedelta(days=55)
    peer=ctx.new_page()
    peer.clock.set_fixed_time(end)
    peer.goto(url,timeout=90000)
    # Both tabs have incremented an initially empty bucket when the second one saves.
    js("logStudy('lab',true)")
    peer.evaluate("logStudy('lab',false);save()")
    p.wait_for_function("activitySummary().at(-1).kinds.lab?.join()==='2,1'")
    js('save()')
    peer.wait_for_function("activitySummary().at(-1).kinds.lab?.join()==='2,1'")
    js("logStudy('lab',false);logStudy('lab',true)")
    peer.evaluate("logStudy('lab',true);save()")
    p.wait_for_function("activitySummary().at(-1).kinds.lab?.join()==='5,3'")
    js('save()')
    peer.wait_for_function("activitySummary().at(-1).kinds.lab?.join()==='5,3'")
    assert js("storageOK") and peer.evaluate('storageOK')
    print('PASS simultaneous additions from two tabs',flush=True)
    assert not errors,errors[:3]
    ctx.close()


if __name__=='__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
        try:
            run(browser,sys.argv[1] if len(sys.argv)>1 else BASE)
        finally:
            browser.close()
