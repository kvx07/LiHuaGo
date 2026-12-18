"""Real observations, fitted slopes, group selection, 39 exit prompts and printable experiment notes."""
import os
import sys
import subprocess
import shutil

from playwright.sync_api import sync_playwright
from exercise_all import BASE, local

READINGS = r"""()=>{
  const cases=[
    [0,'n',[6,9,13],1.5,.02,{gap:3}],
    [1,'m',[0,150,300],50,.08,{spring:1}],
    [1,'m',[0,150,300],75,.08,{axis:1}],
    [3,'F',[.4,1,1.6],2,.005,{drag:1}],
    [3,'M',[.25,.5,1],.8,.005,{axis:1,F:1}],
    [4,'b',[10,13,17],9.8,.005,{f:1}],
    [5,'ms',[50,70,100],9.8,.005,{tilt:1}],
    [6,'r',[10,20,30],2.5,.001,{mode:1}],
    [6,'r',[10,20,30],.1,.001,{w:6}],
    [7,'t',[0,.8,4],.5,.005,{mode:1}],
    [9,'V',[.2,.6,1],1/(Math.PI*.2**2/.96+1/150),.02,{mode:1}],
    [11,'R',[4,10,18],-2,.005,{cell:1}],
    [13,'l',[38,68,98],4*Math.PI**2/9.8,.012,{delay:1}],
    [14,'i',[20,40,55],1.5,.03,{glass:1}],
    [15,'L',[.6,.9,1.2],650/300,.02,{d:.4}],
    [17,'b',[50,150,300],1,.005,{loss:1}],
    [20,'v',[20,28,36],4200,1,{speed:1}],
    [30,'time',[2,5,9],-32000/96500,.001,{cathode:true}],
  ]
  const result=[],seen=new Set()
  const need=(b,desc)=>{if(!b)throw Error(desc)}
  for(const [index,key,arr,target,tol,swap] of cases){
    jump('lab/experiment/'+index)
    const select=s=>$('practical').querySelector(s)
    const set=(k,v)=>{
      const field=select('[data-ph-key="'+k+'"],[data-cp="'+k+'"]')
      if(field.type==='checkbox')field.checked=v
      else field.value=v
      field.dispatchEvent(new Event(field.type==='range'?'input':'change',{bubbles:true}))
    }
    function record(){
      if(index===14)select('[data-ph-op="align"]').click()
      if(index===30)select('[data-op="run"]').click()
      select('[data-ph-op="save"],[data-observe]').click()
    }
    const switchGroup=()=>{for(const [k,v] of Object.entries(swap))set(k,v)}
    const prior=seen.has(index)
    if(prior)switchGroup()
    for(const value of arr){set(key,value);record()}
    const graph=select('.saved-graph')
    const fit=benchFit(index,db.benches[index].rows)
    const label=index+' '+key+' '+JSON.stringify(fit)
    need(fit.points.length===3&&Math.abs(fit.slope-target)<tol,label)
    need(graph&&!/undefined|NaN|Infinity/.test(graph.innerHTML),'display '+label)
    need(document.documentElement.scrollWidth<=innerWidth+1,'width '+label)
    const svg=graph.querySelector('svg'),box=svg.getBoundingClientRect()
    for(const t of svg.querySelectorAll('text')){
       const b=t.getBoundingClientRect()
       need(b.left>=box.left-1&&b.right<=box.right+1&&b.top>=box.top-1&&b.bottom<=box.bottom+1,'axis '+t.textContent+' '+label)
    }
    graph.querySelector('summary').click()
    need(graph.querySelector('.fit-solution').getBoundingClientRect().height>0,'steps')
    graph.querySelector('[data-act="inspect"]').click()
    need($('modal').open&&$('paperSheet').querySelector('.source-img'),'figure')
    closePop()
    labReport(index)
    need($('modal').querySelector('.saved-graph svg'),'no report graph')
    closePop()
    const forecast=$('benchChallenge')
    need(forecast&&!forecast.querySelector('.change-response'),'challenge')
    const compare=$('compareAgainst')
    compare.value=2;compare.dispatchEvent(new Event('change'))
    need($('compareAgainst').value==='2','compare reset')
    if(!prior){
      switchGroup()
      record()
      const mod=benchFit(index,db.benches[index].rows)
      if(index===20)need(!mod.points.length,'untreated gas')
      else if(index!==1&&index!==3)need(mod.points.length===1,'swapped '+index)
    }
    seen.add(index)
    result.push([index,fit.slope])
  }
  return result
}"""

EXIT = r"""([start,end])=>{
  const need=(b,desc)=>{if(!b)throw Error(desc)}
  for(let i=start;i<end;i++){
    jump('lab/experiment/'+i)
    const find=s=>$('benchChallenge').querySelector(s)
    const task=benchChecks[i],name=experimentsList[i][1]
    need(task&&task.explanation&&new Set(task.options).size===3&&task.method,'task '+i)
    find('[data-forecast="1"]').click()
    need(find('.change-response.revise')&&db.benches[i].test.choice===1,'wrong '+name)
    jump('lab')
    const row=$('labtag'+i)
    need(row.textContent.includes('待订正'),name)
    row.closest('.bench-item').querySelector('button[aria-label]').click()
    need(find('.change-response.revise'),name)
    find('.forecast-reveal button').click()
    find('[data-forecast="0"]').click()
    need(!find('.change-response.revise')&&islandMath.source(find('.change-response')).includes(task.explanation),'answer '+name)
    need(db.benches[i].test.tries===2&&db.benches[i].test.choice===task.key,name)
    need(document.documentElement.scrollWidth<=innerWidth+1,'width '+name)
    document.querySelector('[data-act="instrument:picture"]').click()
    need($('modal').open&&$('paperSheet').querySelector('.source-img'),'instrument')
    closePop()
    labReport(i)
    const copy=$('modal').querySelector('.paper-sheet')
    need(islandMath.source(copy).includes(task.explanation)&&islandMath.source(copy).includes(name),'print '+name)
    need(copy.scrollWidth<=copy.clientWidth+1,'report width '+name)
    closePop()
  }
  need(validBenches(db.benches),'invalid backup')
}"""

def run(browser, url):
    pg=browser.new_page(viewport={'width':320,'height':750},reduced_motion='reduce')
    failures=[]
    pg.on('pageerror',lambda e:failures.append(str(e)))
    if url==BASE:
        pg.route(BASE+'**',local)
    pg.goto(url,timeout=90000)
    pg.set_default_timeout(6500)
    js=pg.evaluate
    slopes=js(READINGS)
    print('PASS',len(slopes),'slopes from 15 benches and controlled series.')
    for i in range(0,39,3):
        js(EXIT,[i,i+3])
    pg.reload()
    assert js('Object.values(db.benches).filter(b=>b.test.choice===0).length===39')
    js("jump('lab/experiments/C')")
    pg.fill('#labSearch','中和滴定')
    assert pg.locator('.recap').count()==1
    pg.select_option('#labFilter','test')
    assert pg.locator('.recap').count()==0
    pg.click('#resetLabs')
    assert pg.locator('.recap').count()==18
    js("jump('lab/experiment/11')")
    pg.click('[data-act="jot:lab-11"]')
    note='检查读数 <em>有单位</em> & 核对内阻。'+'记录测量值。'*110+'结论完毕'
    pg.fill('#jotField',note)
    pg.click('#saveJot')
    assert pg.inner_text('#labNoteSlot')==note
    pg.reload()
    pg.locator('[data-act="labReport:11"]').first.click()
    assert pg.inner_text('.written')==note
    js('window.print=()=>{}')
    pg.click('#printHandout')
    result=pg.pdf(format='A4')
    assert result.startswith(b'%PDF')
    if shutil.which('pdftotext'):
        text=subprocess.run(['pdftotext','-','-'],input=result,check=True,capture_output=True).stdout.decode()
        assert '结论完毕' in text and '考场追问' in text and '进度保存在本机' not in text, text[-220:]
    assert not failures,failures
    pg.close()
    print('PASS 39 exit prompts, gallery, search, error correction, notes, print and restore.')

if __name__=='__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
        try:
            run(browser,sys.argv[1] if len(sys.argv)>1 else BASE)
        finally:
            browser.close()
