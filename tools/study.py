"""Browser regression tests of the lessons, paper index and all 39 experiment benches."""
from playwright.sync_api import sync_playwright
from exercise_all import load_all_diagrams, BASE, local
import os
import sys

# Actual input sequences from each experiment's initial conditions.
CHEMISTRY = [
    'finish mass=.585 level=0 wash=true finish', 'k m guess=3 verify', 'prep ba acid',
    'co ba oh co filter acid', 'run mode=1 run mode=2 run', 'record conc=2',
    'close conventional=true', 'model=1 model=2 model=3 model=4',
    'run test=1 run test=2 run', 'run cathode=true run', 'load=1 stop time=30',
    'volume=1.5 control=true', 'near tenth tenth tenth tenth tenth drop wait',
    'test wet=true test', 'add extra', 'collect liquid=1 collect',
    'mix heat acid=true mix heat', 'split iodine base cu time=2 split base cu iodine',
]

INTERACTIONS = r"""() => {
  const fail=(ok,why)=>{if(!ok)throw Error(location.hash+' '+why)}
  const one=sel=>{const el=document.querySelector(sel);fail(el,sel);return el}
  const tap=act=>one('[data-act="'+act+'"]').click()
  const width=label=>fail(document.documentElement.scrollWidth<=innerWidth+1, label+' overflow '+innerWidth)
  const type=(el,v)=>{
    if(el.type==='checkbox')el.checked=v==='true'
    else el.value=String(v)
    el.dispatchEvent(new Event(el.type==='range'||el.type==='search'?'input':'change',{bubbles:true}))
  }
  function lesson(id){
    jump('lesson/'+id)
    fail(ss()===id[0] && one('.teachingfig svg').viewBox.baseVal.width>0,'wrong figure')
    fail(one('.derivation').children.length===3,'incomplete explanation')
    fail(!one('#paperPiece').open,'premature exam')
    one('.class-after > summary').click()
    tap('flipStudy:'+id)
    fail(one('#preview').hidden && one('#recall').open,'recall mode')
    tap('recognize:'+id+':'+id)
    fail(islandMath.source(one('.matchresult')).includes(bySkill[id].rule),'recall answer')
    one('#check summary').click()
    tap('rate:lesson:'+id+':1')
    fail(db.seen[id]===1,'recall state')
    tap('flipStudy:'+id)
    one('#paperPiece > summary').click()
    fail(one('.examitem').offsetWidth>0 && one('.examitem').innerText.length>20,'missing source')
    one('.examitem summary').click()
    fail(one('.examitem .sourcebar a').href.startsWith('https://'),'source')
    width('lesson '+id)
  }
  function labs(tasks) {
    const answers=[.52,50,5,2,2.766,9.8,1,3,.73,1.14,120,2,.2,9.79,1.5,650,2,3,4,1,140]
    let events=[]
    document.addEventListener('practical-complete',e=>events.push(e.detail.index))
    fail(labTopics.length===39 && labTopics.every((ids,i)=>ids.every(id=>bySkill[id].sub===experimentsList[i][0][0])),'mapping')
    for(let i=0;i<39;i++){
      jump('lab/experiment/'+i)
      const caption=experimentsList[i][1]
      fail(one('h1').textContent===caption,'lab title')
      one('#practical svg');width(caption)
      fail(!db.practicalDone[i],'premature completion')
      if(i<21){
        const op=id=>one('[data-ph-op="'+id+'"]').click()
        if(i===10){op('zero');type(one('[data-ph-key=link]'),1)}
        if(i===14)op('align')
        const inp=one('.ph-ask input')
        inp.value='999999'
        op('check')
        fail(!db.practicalDone[i],'wrong measurement accepted')
        op('save');op('return0')
        const val=parseFloat(document.querySelectorAll('.ph-keys strong')[2]?.textContent)
        if(i===13)answers[i]=4*Math.PI**2*.8/(val/20)**2
        if(i===19)answers[i]=1e7/(50*2000*val)
        inp.value=answers[i]
        op('check')
      }else{
        for(const task of tasks[i-21].split(' ')){
          const [key,v]=task.split('=')
          if(v===undefined)one('[data-op="'+key+'"]').click()
          else type(one('[data-cp="'+key+'"]'),v)
        }
      }
      fail(db.practicalDone[i] && events[i]===i, caption+' '+document.querySelector('.ph-reply,.cp-state')?.textContent)
      fail(!/NaN|Infinity|undefined/.test(one('#practical').innerHTML),'invalid value')
      width('results '+caption)
      one('#checkedLab').click()
      fail(db.experiments[i],'lab recap')
    }
    fail(events.length===39,'duplicate completions')
  }
  function checkPapers(sub) {
    jump('exams/'+sub+'/all')
    fail(frequencyCSV().split('\r\n').length===subSkills().length+1,'csv count')
    const cols=papers.filter(p=>p.sub===sub)
    const all=cols.flatMap(p=>p.items)
    fail(document.querySelectorAll('.model').length===subSkills().length,'rank count')
    for (const sort of ['average','level','hits','']){
      type(one('#exam-sort'),sort)
      width('ranking')
    }
    const d=one('.model');d.open=true;d.ontoggle()
    const key=one('.examitem').dataset.paper
    one('.examitem summary').click()
    tap('rate:exam:'+key+':1')
    tap('examMode:saved')
    fail(one('.examitem').dataset.paper===key,'mark')
    tap('rate:exam:'+key+':2')
    fail(!document.querySelector('.examitem'),'remove from recall')
    tap('examMode:papers')
    for (const p of cols){
      tap('examPaper:'+p.id)
      fail(document.querySelectorAll('.examitem').length===p.items.length,'paper size')
      for(const [i,row] of Array.from(document.querySelectorAll('.examitem')).entries()){
        const it=p.items[i]
        row.querySelector('summary').click()
        fail(islandMath.source(row).includes(it.task) && islandMath.source(row).includes(it.method),'missing text '+it.key)
        fail(row.querySelector('a.original-paper').getAttribute('href')===fixedSource(it) && fixedSource(it).startsWith(p.url),'wrong link '+it.key)
        const booklet=studentBooklet(it)
        if(p.sub==='C'){
          const archive=chemistrySource(it)
          fail(archive&&row.querySelector('.sourcebar .chemical-paper').getAttribute('href')===archive.url,'题图 '+it.key)
          if (archive.context) fail(row.querySelector('.prior-paper').getAttribute('href')===archive.context,'共用材料 '+it.key)
          if (archive.analysis) fail(row.querySelector('.chem-explain').getAttribute('href')===archive.analysis,'解析 '+it.key)
        }
        if(p.sub==='P')fail(booklet && row.querySelector('.sourcebar .student-paper').getAttribute('href')===booklet.url && booklet.page>0,'wrong PDF '+it.key)
      }
      width('whole '+p.id)
    }
    type(one('#examQuery'),all.at(-1).task)
    fail(document.querySelectorAll('.examitem').length===1,'search')
    type(one('#examQuery'),'')
    tap('examMode:rank')
    for(const p of cols){
      type(one('#exam-region'),p.region)
      type(one('#exam-year'),p.year)
      fail(sampleFor().length===1 && sampleFor()[0]===p,p.id+' filters')
      fail(one('.ranktitle small').textContent.includes('1/1'),'denominator')
    }
    tap('sprint:exam')
    for(let n=0;n<5;n++){tap('quickReveal');tap('quickRate:'+(1+n%2))}
    fail(quickSet.missed.length===3,'timed recap')
    tap('close');jump('review')
    tap('sprint:lesson');tap('quickReveal');tap('quickRate:2');tap('close')
    width('recall')
  }
  return window.verify={lesson,labs,checkPapers,width},true
}"""

def study(browser, url):
    errors=[]
    pg=browser.new_page(viewport={'width':320,'height':845}, reduced_motion='reduce')
    pg.on('pageerror',lambda e:errors.append(str(e)))
    pg.on('response',lambda r:errors.append((r.status,r.url)) if r.status>=400 else None)
    if url==BASE:
        pg.route(BASE+'**',local)
    pg.goto(url,timeout=60000)
    load_all_diagrams(pg)
    assert not errors,errors
    pg.evaluate(INTERACTIONS)
    pg.evaluate("""()=>{
      jump('lab/experiments/C')
      if(ss()!=='C'||document.querySelectorAll('.recap').length!==18)throw Error('chemistry index')
      handlers.sub('P')
      if(ss()!=='P'||document.querySelectorAll('.recap').length!==21)throw Error('subject switch')
    }""")
    pg.evaluate('tasks=>verify.labs(tasks)', CHEMISTRY)
    print('39 labs completed and recorded.',flush=True)
    pg.reload()
    assert pg.evaluate("Object.keys(db.practicalDone).length===39 && Object.keys(db.experiments).length===39")
    pg.evaluate(INTERACTIONS)
    for sub in ['P','C']:
        pg.evaluate("sub=>verify.checkPapers(sub)",sub)
        keys=pg.evaluate('sub=>skills.filter(s=>s.sub===sub).map(s=>s.id)',sub)
        for i in range(0,len(keys),10):
            pg.evaluate('ids=>ids.forEach(verify.lesson)',keys[i:i+10])
        print(sub,len(keys),'lessons, recall, exam links and filters passed.',flush=True)
    for w in [360,390,500,690,731,768,850,960,1290]:
        pg.set_viewport_size({'width':w,'height':885})
        pg.evaluate("""()=>{
         for(const view of ['home','exams/P/all','exams/C/all','lesson/P02-1','lesson/C12-3',
            'lab/experiment/0','lab/experiment/33','review']){jump(view);verify.width(view)}
        }""")
    print('Exam sketches',pg.evaluate(
        "['P','C'].map(sub=>[...papers.flatMap(p=>p.items),...fieldExamples].filter(it=>it.p.sub===sub && paperDiagram(it)).length)"))
    print('Exercises with dedicated diagrams',pg.evaluate(
        "['P','C'].map(sub=>Object.values(questions).filter(q=>q.s.sub===sub && diagram(q)).length)"))
    assert not errors,errors[:10]
    pg.close()

if __name__=='__main__':
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
        study(b,sys.argv[1] if len(sys.argv)>1 else BASE)
        b.close()
