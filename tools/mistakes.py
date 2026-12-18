"""Trigger all choice, numeric and rubric corrections using their onscreen controls."""
import os
import sys
from playwright.sync_api import sync_playwright
from exercise_all import BASE,local

CHECK=r"""sub=>{
 const failures=[]
 const tested={pick:0,number:0,written:0,total:0}
 const find=(sel)=>document.querySelector(sel)
 const click=(cmd)=>find('[data-act="'+cmd+'"]').click()
 const fill=(value)=>{
   const input=$('answer')
   input.value=value
   input.dispatchEvent(new Event('input',{bubbles:true}))
 }
 const check=(x,msg)=>{if(!x)throw Error(msg)}
 for(const q of Object.values(questions).filter(q=>q.s.sub===sub)){
   const data=repairs[q.key]
   if(!data){failures.push(q.key+' missing exercises');continue}
   const parts=data.parts
   const k=q.key
   db=initial()
   db.subject=sub
   for(let idx=0;idx<parts.length;idx+=q.type==='number'?2:1){
     const expected=parts[idx+(q.type==='number'?1:0)]
     try{
      start([q],'wrong')
      const r=currentRun()
      check(!find('.answer-guidance,.other-errors'),'guidance before answer')
      if(q.type==='pick'){
        const node=Array.from(document.querySelectorAll('.options .option')).find(b=>islandMath.source(b.querySelector('div'))===q.ans[idx+1])
        node.click()
      }else if(q.type==='written'){
        fill('只完成了其中几步')
        click('submit')
        for(const b of document.querySelectorAll('[name=point]'))if(+b.value!==idx)b.click()
      }else fill(String(parts[idx]))
      click('submit')
      islandMath.typeset(document.body)
      const out=r.results[k]
      check(!out.ok&&!out.skip,'grade')
      check(islandMath.source(find('.answer-guidance p'))===expected,'guidance '+out.response)
      const other=find('.question>.other-errors')
      if(other){
        other.open=true
        check(Array.from(other.querySelectorAll('dd')).map(e=>islandMath.source(e)).every(text=>text!==expected),'duplicate hint')
      }
      check(document.documentElement.scrollWidth<=innerWidth+1,'feedback overflow '+innerWidth)
      click('finish')
      const report=db.reports[0]
      const node=find('[data-result-key]')
      node.open=true
      node.ontoggle()
      islandMath.typeset(document.body)
      check(islandMath.source(find('.answer-content .answer-guidance p'))===expected,'history')
      const review=document.createElement('div')
      review.innerHTML=correctionSheet(q,latestObstacle(q))
      check(islandMath.source(review.querySelector('.answer-guidance p'))===expected,'notebook previous obstacle')
      check(document.documentElement.scrollWidth<=innerWidth+1,'history overflow '+innerWidth)
      tested[q.type]++
      tested.total++
     }catch(err){
       failures.push(q.key+'#'+idx+' '+err.message)
       db=initial()
       db.subject=sub
     }
   }
 }
 return {failures,tested}
}"""

def run(browser,url,subjects):
    pg=browser.new_page(reduced_motion='reduce',viewport={'width':320,'height':836})
    errors=[]
    pg.on('pageerror',lambda e:errors.append(str(e)))
    if url==BASE:
        pg.route(BASE+'**',local)
    pg.goto(url,timeout=90000)
    for sub in subjects:
        result=pg.evaluate(CHECK,sub)
        print(sub,result['tested'],flush=True)
        assert not result['failures'],result['failures'][:25]
    assert not errors,errors
    assert pg.evaluate("""()=>{
      for(const q of Object.values(questions)){
        if(!q.rounding)continue
        const dx=10**(-q.decimals)
        if(!grade(q,String(q.ans+.49*dx))||grade(q,String(q.ans+.51*dx)))return false
      }
      return grade(questions['P04-3_2'],'11/6')&&grade(questions['P04-3_3'],'25/6')&&grade(questions['C09-1_2'],'−91.45')&&!grade(questions['C09-1_2'],'−91.55')
    }""")
    print('PASS full distractors and incorrect numeric and written responses, all precision boundaries.')
    pg.close()

if __name__=='__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
        try:
            run(browser,sys.argv[1] if len(sys.argv)>1 else BASE,os.getenv('TEST_SUBJECTS','PC'))
        finally:
            browser.close()
