"""Recommendations obey the same course boundary before and after save, including single-chapter practice."""
import os
import sys
from playwright.sync_api import sync_playwright
from exercise_all import BASE,local
from pairs import INSTALL

SCOPES=r"""sub=>{
 const {need}=pairQA
 let n=0,questionsSeen=0
 db=initial()
 db.subject=sub
 for(const [id,parent] of Object.entries(lessonBefore)){
   need(bySkill[id]&&bySkill[parent]&&bySkill[id].code===bySkill[parent].code&&parent<id,'bad prerequisite '+id)
 }
 const all=mainChapters(sub)
 for(const scope of ['first','comp','main',...all.flatMap(ch=>[ch.code,'only-'+ch.code])]){
   db.scope[sub]=scope
   need(validScope(sub,scope),'invalid saved scope '+scope)
   const expected=schoolChapters().flatMap(c=>c.list)
   const included=s=>expected.includes(s)
   const ids=scopeTopics(), selected=schoolFocus()
   const list=rangeSkills(),plan=lessonPlan(),start=plan[0].s
   need(list.length===expected.length&&list.every(included)&&plan.length===list.length&&plan.every(e=>included(e.s)),scope+' plan')
   if(selected)need(start.code===selected&&!plan[0].needs,scope+' entry '+start.id)
   if(oneChapter(scope)){
     need(list.every(s=>s.code===selected),'chapter '+scope)
     for(const row of plan)if(lessonBefore[row.s.id]){
       need(plan.findIndex(e=>e.s.id===lessonBefore[row.s.id])<plan.indexOf(row),'out of order '+scope+' '+row.s.id)
     }
   }
   const diag=diagnosticQuestions(sub,scope)
   need(new Set(diag).size===6&&diag.every(q=>included(q.s)&&q.type!=='written'),scope+' diagnostic')
   need(new Set(diag.map(q=>q.s)).size===Math.min(6,list.length),'coverage '+scope)
   const day=dailyPractice(10)
   need(day[0].q.s===start&&day.every(({q})=>included(q.s)&&q.level<2),scope+' quick set')
   const labs=list.map(s=>nextExperiment(s)).filter(i=>i!==-1)
   need(labs.every(i=>scopeContains(experimentsList[i][0])),scope+' experiment')
   const ex=list.map(s=>modelExample(s)).filter(Boolean)
   need(ex.every(it=>it.ids.every(id=>ids.has(id))),scope+' original')
   const guide=guidePracticeSet()
   need(guide.length&&guide.every(l=>scopeContains(l.through)),scope+' handbook')
   const trip=pickTrip(sub,scope)
   need(validTreks({[sub]:trip})&&trip.items.every(k=>ids.has(k.id)),scope+' expedition')
   for (const kind of ['exam','lesson']){
     const recall=selectRecall(kind)
     need(recall.every(it=>it.ids?it.ids.every(id=>ids.has(id)):ids.has(it.id)),scope+' recall')
   }
   for(const mode of ['stage','one','two'])for(const focus of ['balance','fresh','weak','key']){
     const args=[mode,selectionPool(mode,schoolChapters(),focus),8,focus]
     const data=buildSelection(...args,new Set(),selected)
     need(data.every(q=>included(q.s))&&data.length===Math.min(8,args[1].length),scope+' paper '+mode)
     if(oneChapter(scope)&&mode!=='two'&&focus==='balance'){
       need(data[0].s===start,'initial prerequisite '+scope+' '+mode)
     }
     const more=buildSelection(...args,new Set(),selected)
     need(more.every((q,i)=>q===data[i]),scope+' unstable paper '+mode)
     if(args[1].length>data.length){
       const swap=buildSelection(...args,new Set(data.map(q=>q.key)),selected)
       need(swap.some(q=>!data.includes(q)),scope+' reshuffle '+mode)
     }
     questionsSeen+=data.length
   }
   n++
 }
 for(const scope of ['book5','only-','P00','only-P28','only-C21',sub==='P'?'only-C01':'only-P01',[],3])
   need(!validScope(sub,scope),'invalid scope accepted '+scope)
 return [n,questionsSeen]
}"""
EVIDENCE=r"""sub=>{
 const {need}=pairQA
 db=initial()
 db.subject=sub
 const ch=mainChapters(sub)[2],s=ch.list[0]
 const older=mainChapters(sub)[0].list[0]
 const q=s.qs[1],outside=older.qs[0]
 const exam=recallPool('exam').find(it=>it.ids.includes(older.id))
 const scope='only-'+ch.code
 db.scope[sub]=scope
 record(outside,false,false,1,'lesson')
 db.memory[exam.key]={day:today(),due:today(),level:0}
 db.seen[older.id]=1
 db.examStudy[exam.key]=1
 db.focus[sub]=[s.id]
 need(!diagnosisOpen(s)&&!weakLinks().length,'inactive history or out of range')
 jump('review')
 need(!selectRecall('exam').includes(exam)&&!selectRecall('lesson').includes(older),'old mark leaked')
 need(selectRecall('exam','due').includes(exam)&&selectRecall('lesson','due').includes(older),'prior dates lost')
 stat(outside).due=today()
 need(weekQueue()[0].qs.includes(outside)&&!dailyPractice().some(row=>row.q===outside),'prior exercise lost')
 record(q,false,false,2,'diagnostic',{skip:true})
 need(diagnosisOpen(s)&&lessonPlan()[0].target===q&&dailyPractice()[0].q===q,'diagnosis')
 record(q,true,false,2,'lesson')
 need(!diagnosisOpen(s)&&!lessonPlan().some(row=>row.target===q)&&!weakLinks().length,'stale diagnosis')
 record(q,true,true,2,'lesson')
 need(weakLinks()[0]?.s===s&&lessonPlan()[0].target===q,'assistance')
 record(q,true,false,2,'lesson')
 const e=recallPool('exam').find(it=>answerLetters(it)&&visibleExam(it,scopeTopics()))
 if(e){
   db.originals[e.key]={day:today(),correct:false}
   need(lessonPlan()[0].test===e,'paper evidence')
   const weak=selectionPool('one',[ch],'weak')
   need(weak.length===4&&weak.every(p=>p.s.id===e.ids[0]),'secondary tag marked wrong')
   db.originals[e.key].correct=true
   need(!selectionPool('one',[ch],'weak').length,'corrected past paper')
 }
 db.scope[sub]=ch.code
 need(lessonPlan()[0].target===outside&&lessonPlan()[1].direct,'old error with current chapter')
 db.scope[sub]=scope
 need(lessonPlan()[0].s.code===ch.code,'chapter priority')
 start([outside],'lesson')
 jump('home')
 need(activeStudy().some(t=>!t.within&&t.act==='resume')&&!document.querySelector('.hero [data-act="resume"]'),'unfinished outside draft')
 jump('review')
 need(!document.querySelector('.revision-priority [data-act="resume"]'),'old draft in review')
 jump('log/'+sub)
 need(document.querySelector('[data-act="resume"]')&&currentRun().keys.includes(outside.key),'lost old run')
 return true
}"""

VIEW=r"""sub=>{
 const {need,one,width}=pairQA
 db=initial()
 db.subject=sub
 jump('home')
 const dialog=()=>{
   width()
   const m=$('modal')
   need(m.open&&m.scrollWidth<=m.clientWidth+1,'dialog overflow '+m.innerText.slice(0,20))
   for(const el of m.querySelectorAll('button, select, summary, .scope-style label')){
      const b=el.getBoundingClientRect()
      need(!b.width||b.left>=0&&b.right<=innerWidth&& (el.tagName==='SELECT'||el.clientWidth>=el.scrollWidth-2),'cropped '+el.textContent)
   }
 }
 handlers.tour()
 dialog()
 need(document.querySelectorAll('.guide-choice').length===5,'guide')
 handlers.range()
 const code=sub==='P'?'P18':'C11'
 $('diagScope').value=code
 $('diagScope').onchange()
 one('#scopeStyle [value=only]').click()
 dialog()
 const first=one('.scope-start b').textContent
 need(first===lessonPlan(sub,'only-'+code)[0].s.name,'preview')
 handlers.openDiag()
 dialog()
 need(chosenScope()==='only-'+code,'diagnostic reset')
 const other=sub==='P'?'C':'P'
 handlers.diagSub(other)
 handlers.diagSub(sub)
 need(chosenScope()==='only-'+code,'subject changed preview')
 handlers.skipDiag()
 need(currentScope()==='only-'+code&&!db.scope[other],'wrong subject')
 width()
 need(one('.unit')?.dataset.chapter===code&&document.querySelectorAll('.unit').length===1,'single chapter in map')
 handlers.book(-1)
 width()
 need(document.querySelectorAll('.unit').length===courseChapters().length,'navigate all')
 handlers.book(-2)
 width()
 need(one('.unit')?.dataset.chapter===code,'return current')
 jump('home')
 need(one('.hero h1').textContent===first&&one('#mapDetail h3').textContent===first,'preview discrepancy')
 width()
 one('.route-why').click()
 one('.route-notes').open=true
 dialog()
 jump('review')
 width()
 for(const k of ['stage','one','two']){
    handlers.config(k)
    need($('scope').value==='current'&&plannedChapters().length===1,'initial set')
    need(previewPlan.qs.every(q=>q.s.code===code),'outside scope')
    one('.selection-why').open=true
    dialog()
    if(one('.selection-head button'))one('.selection-head button').click()
    dialog()
    closePop()
 }
 one('.more-links').open=true
 one('.more-links .recap').open=true
 width()
 jump('cases/'+sub)
 width()
 handlers.filterCases('range')
 width()
 need(!one('.case-card'),'cross subject in single chapter')
 handlers.filterCases('reset')
 jump('log/'+sub)
 width()
 return currentScope()
}"""

def run(browser,url):
    pg=browser.new_page(viewport={'width':1260,'height':820},reduced_motion='reduce')
    err=[]
    pg.on('pageerror',lambda e:err.append(str(e)))
    if url == BASE:pg.route(BASE+'**',local)
    pg.goto(url,timeout=60000)
    js=pg.evaluate
    js(INSTALL)
    for sub in ['P','C']:
        js("jump('home')")
        n,m=js(SCOPES,sub)
        print('PASS',sub,n,'scopes,',m,'question placements',flush=True)
        assert js(EVIDENCE,sub)
        for w in [320,360,390,550,620,767,825,975,1270]:
            pg.set_viewport_size({'width':w,'height':770})
            scope=js(VIEW,sub)
        pg.reload()
        assert js("currentScope()")==scope
        js(INSTALL)
    assert not err,err
    print('PASS scope, evidence, drafts, agenda, switching, placement and range dialogs across 9 widths.',flush=True)
    pg.close()

if __name__=='__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
        run(browser,sys.argv[1] if len(sys.argv)>1 else BASE)
        browser.close()
