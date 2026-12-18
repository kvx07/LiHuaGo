"""Check original answers after a retry, note search, worksheets and correction of every quick prompt."""
import os
import sys
import json
import shutil
import subprocess
from playwright.sync_api import sync_playwright
from exercise_all import BASE, local

FILL=r"""sub=>{
 db=initial()
 db.subject=sub
 const data=subQuestions().filter(q=>!q.s.custom)
 for(const [i,q] of data.entries()){
   const r={response:'原答 <mark>保留</mark> '+q.key,help:false,skip:false,points:q.type==='written'?[0]:[]}
   record(q,false,false,i+2,'one',r)
   const info=stat(q)
   info.day=today()-Math.floor(i/12)
   info.error=errTypes[i%6]
   if(i%5===0)db.star[q.key]=true
   if(i%8===0)db.journal[q.key]={day:today(),text:'题目笔记　'+q.key}
 }
 const s=data[1].s
 db.journal[s.id]={day:today(),text:'课堂笔记　科学记数法'}
 const index=sub==='P'?0:33
 db.journal[labMemoKey(index)]={day:today(),text:'实验结论　前后读数'}
 save()
 jump('errors')
 return data.length
}"""
VIEWS=r"""()=>{
  const need=(c,msg)=>{if(!c)throw Error(msg+' @ '+innerWidth)}
  const width=k=>need(document.documentElement.scrollWidth<=innerWidth+1,k+' overflow')
  for(const slug of ['', 'done','hint','star','notes','checks']){
     jump('errors/'+slug)
     width(slug)
     const draw=$('bookEntry')
     if(draw)need(draw.scrollWidth<=draw.clientWidth+1,'drawing '+slug)
  }
  jump('errors')
  const first=document.querySelector('.folio-check')
  first.open=true
  need(first.textContent.includes('原答 <mark>保留</mark>')&&!first.querySelector('mark'),'escaped')
  const reason=first.querySelector('.reason button:not(.selected)')
  reason.click()
  need(first.querySelector('.fix-tip').textContent===obstacleTips[reason.textContent],'actionable feedback')
  width('first')
  document.querySelector('[data-sheet-turn="1"]').click()
  const ids=Array.from(document.querySelectorAll('[data-page-key]'),b=>b.dataset.pageKey)
  need(ids.length===8&&JSON.stringify(ids)===JSON.stringify(markedQuestions().map(q=>q.key)),'page 2')
  document.querySelector('[data-act=printBook]').click()
  const prompt=Array.from($('modal').querySelectorAll('.sheet-item h3'),e=>islandMath.source(e))
  need(prompt.length===8&&prompt.every((t,i)=>t.includes(questions[ids[i]].text)),'print first')
  const order=()=>islandMath.source($('modal').querySelector('.sheet-options'))
  const letters=order()
  $('includeKey').click()
  need(letters===order()&&$('modal').querySelectorAll('.sheet-solution').length===8,'scrambled')
  for(const [j,q] of markedQuestions().entries()){
    if(q.type!=='pick')continue
    const idx='ABCD'.indexOf($('modal').querySelectorAll('.sheet-answer')[j].textContent[0])
    const choice=Array.from($('modal').querySelectorAll('.sheet-item')[j].querySelectorAll('li'))[idx]
    need(islandMath.source(choice)===q.ans[0],'wrong answer key '+q.key)
  }
  for(const el of $('modal').querySelectorAll('.sheet-item,.sheet-solution'))need(el.scrollWidth<=el.clientWidth+1,'print wrap')
  closePop()
  const buttons=document.querySelectorAll('[data-mark]')
  buttons[1].click();buttons[3].click()
  document.querySelector('[data-sheet-turn="-1"]').click()
  document.querySelector('[data-mark]').click()
  need(markedQuestions().length===3&&markedQuestions()[1].key===ids[1],'cross-page')
  $('selectPage').click()
  need(!notebook.marked.size,'clear selection')
}"""

CHECKS=r"""sub=>{
 db=initial()
 db.subject=sub
 let count=0
 for(const s of subSkills()){
    const m=changes[s.id]
    if(!m)continue
    const n=m.cases?.length||1
    db.probes[s.id]={seen:(1<<n)-1+32,weak:(1<<n)-1+32,day:today(),tries:n+1}
    count+=n+1
 }
 for(const [i,[code]] of experimentsList.entries()){
    if(code[0]!==sub)continue
    labLog(i).test={choice:1,tries:1,day:today()};count++
 }
 save();jump('errors/checks')
 if(pendingChecks().length!==count)throw Error('missing prompts')
 return count
}"""
CLEAR=r"""howMany=>{
 const need=(c,msg)=>{if(!c)throw Error(msg)}
 for(let i=0;i<howMany;i++){
    const pending=pendingChecks()
    const current=pending.find(e=>e.key===notebook.key)
    need(current,'entry missing')
    const el=$('checkAgain')
    need(islandMath.source(el).includes(current.task.prompt),current.key)
    need(document.documentElement.scrollWidth<=innerWidth+1,'overflow '+current.key)
    function choose(n){$('checkAgain').querySelector('[data-forecast="'+n+'"]').click()}
    function next(){$('checkAgain').querySelector('.forecast-reveal button').click()}
    if(i===0){
       choose((current.task.key+1)%current.task.options.length)
       need(pendingChecks().length===pending.length,'wrong granted')
       next()
    }
    choose(current.task.key)
    need(islandMath.source(el.querySelector('.change-response')).includes(current.task.explanation),'feedback '+current.key)
    need(pendingChecks().length===pending.length-1,'did not clear '+current.key)
    next()
 }
 need(Object.keys(db.answers).length===0,'prompts leaked to mastery')
}"""

def test(browser,url):
    pg=browser.new_page(viewport={'width':320,'height':795},reduced_motion='reduce')
    failures=[]
    pg.on('pageerror',lambda e:failures.append(str(e)))
    if url==BASE:
        pg.route(BASE+'**',local)
    pg.goto(url,timeout=90000)
    pg.set_default_timeout(6000)
    js=pg.evaluate
    total=0
    for sub in ['P','C']:
        n=js(FILL,sub)
        assert js('errList().length')==n
        for w in [320,365,390,532,640,750,829,835,970,1060,1210,1500]:
            pg.set_viewport_size({'width':w,'height':810})
            js(VIEWS)
        pg.select_option('#errReason','选错方法')
        assert js("errList().length>0&&errList().every(q=>stat(q).error==='选错方法')")
        pg.fill('#bookSearch','不会出现的字符串')
        assert pg.locator('.notebook-blank').count()==1
        pg.click('[data-act=bookReset]')
        pg.click('[data-act="errtab:5"]')
        pg.fill('#bookSearch','科学记数法')
        assert pg.locator('.notebook-row').count()==1
        pg.fill('#bookSearch','前后读数')
        pg.click('[data-act^="labReport:"]')
        assert '前后读数' in pg.inner_text('.written')
        pg.click('#modal [data-act=close]')
        pg.click('[data-act="errtab:0"]')
        js("worksheet(subQuestions().slice(0,8),'重练与订正',true);window.print=()=>{}")
        pg.click('#printHandout')
        pdf=pg.pdf(format='A4')
        if shutil.which('pdftotext'):
            t=subprocess.run(['pdftotext','-','-'],input=pdf,check=True,capture_output=True).stdout.decode()
            assert '参考答案与解析' in t and '进度保存在本机' not in t and t.count('再检查')>=8,t[-300:]
        pg.click('#modal [data-act=close]')
        with pg.expect_download() as dl:
            pg.click('[data-act=settings]')
            pg.click('[data-act=backup]')
        export=json.loads(dl.value.path().read_text())['data']
        with pg.expect_file_chooser() as sel:
            pg.click('[data-act=restore]')
        sel.value.set_files(dl.value.path())
        with pg.expect_navigation():
            pg.click('[data-act=applyBackup]')
        assert js('db.answers')==export['answers']
        print('PASS',sub,n,'items, 12 layouts, pages, selections, notes, worksheet and backup',flush=True)
        pg.set_viewport_size({'width':320,'height':740})
        count=js(CHECKS,sub)
        total+=count
        for i in range(0,count,15):
            js(CLEAR,min(count-i,15))
        pg.reload()
        assert js('pendingChecks().length===0')
        print('PASS',sub,count,'quick corrections',flush=True)
    print('Total prompts',total)
    assert not failures,failures[:4]
    pg.close()

if __name__=='__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
        try:
            test(browser,sys.argv[1] if len(sys.argv)>1 else BASE)
        finally:
            browser.close()
