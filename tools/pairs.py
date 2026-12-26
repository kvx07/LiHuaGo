"""Exercise both sides of each sourced comparison, figures, feedback, notebook and backups."""
import os
import sys
import json
from playwright.sync_api import sync_playwright
from exercise_all import BASE, local

INSTALL = r"""() => {
 const need=(ok,why)=>{if(!ok)throw new Error(location.hash+' '+innerWidth+'px '+why)}
 const one=s=>document.querySelector(s)
 const tap=s=>{
   const b=one(s)
   need(b&&!b.disabled&&b.getClientRects().length,s)
   b.click()
 }
 const act=k=>tap('[data-act="'+k+'"]')
 const width=()=>{
   // Measure after formulas become their final KaTeX layout, not the raw TeX fallback.
   if(typeof islandMath?.typeset==='function')islandMath.typeset(document.body)
   need(document.documentElement.scrollWidth<=innerWidth+1,'horizontal scroll')
   for(const el of document.querySelectorAll('#app button, #app input, #app h1, #app h2, #app a')) {
     const a=el.getBoundingClientRect()
     // KaTeX's invisible metric phantoms can extend a few pixels past a heading/link box;
     // buttons and inputs stay at the strict 2 px tolerance so clipping is still caught.
     const allowance=(/^(H1|H2|A)$/.test(el.tagName)&&el.querySelector('.katex'))?8:2
     need(!a.width || a.left>=-1&&a.right<=innerWidth+1&&el.scrollWidth<=el.clientWidth+allowance,(el.innerText||el.className)+' clipped')
   }
 }
 function fig(svg){
   const box=svg.getBoundingClientRect()
   need(box.width>220&&svg.getAttribute('aria-label')?.trim().length>3,'figure or accessible label')
   for(const el of svg.querySelectorAll('[fill],[stroke]')){
     for(const name of ['fill','stroke']){
       const v=el.getAttribute(name)
       need(v===null||CSS.supports('color',v)||v==='none',name+' '+v)
     }
     need([...el.attributes].every(({value})=>!/NaN|Infinity|undefined/.test(value)),'bad svg coordinates '+el.outerHTML.slice(0,120))
   }
   const labels=Array.from(svg.querySelectorAll('text'))
   labels.forEach((a,i)=>{
     const r=a.getBoundingClientRect(), text=a.textContent
     need(r.left>=box.left-1&&r.top>=box.top-1&&r.right<=box.right+1&&r.bottom<=box.bottom+1,'clipped '+text)
     for(const b of labels.slice(0,i)){
       const rb=b.getBoundingClientRect()
       const ow=Math.min(rb.right,r.right)-Math.max(rb.left,r.left)
       const oh=Math.min(rb.bottom,r.bottom)-Math.max(rb.top,r.top)
       need(ow<2||oh<3,'overlap '+text+' / '+b.textContent)
     }
   })
 }
 const pick=(n,k)=>tap('#choice'+n+' [data-forecast="'+k+'"]')
 function sweep(list,miss){
   for(const id of list){
     const pair=comparisons[id],sub=pair.s.sub
     jump('pairs/'+sub+'/'+id)
     need(ss()===sub && $('choice0')&&$('choice1'),'deep link')
     if(db.pairs[id]?.rounds)act('restartPair:'+id)
     need(!one('#choice2').getClientRects().length,'transfer concealed')
     for(let i=0;i<2;i++){
       const root=$('choice'+i), t=pair.tasks[i]
       const a=root.querySelector('a.student-paper, a.original-paper')
       need(a?.getAttribute('href')===(studentBooklet(t.item)?.url||chemistrySource(t.item)?.url||fixedSource(t.item)),'source '+i)
       need(root.querySelector('.pair-refs [data-act="'+itemAct(t.item)+'"]'),'missing study link '+i)
       need(!!root.querySelector('.pair-refs [data-act="'+sheetAct('one-'+t.item.key)+'"]')===!!answerLetters(t.item),'grading mismatch '+i)
       const text=islandMath.source(root)
       if(id==='C03-2'&&i===1) {
         need(text.includes(t.prompt.replace('合金钢','钢材'))&&!text.includes('合金钢'),'乙题提前提示材料类别')
       } else if(id==='C13-1'&&i===1) {
         need(text.includes(t.prompt.split('。').at(-1))&&!text.includes('3d⁶4s²'),'乙题透露甲题的电子排布')
       } else need(text.includes(t.prompt),'missing question '+i)
       const s=root.querySelector('.island-fig svg')
       need(s,'missing drawing')
       fig(s)
     }
     const first=miss?0:1
     pick(first,2)
     need(!one('[data-forecast]:disabled')&&!one('.change-response'),'answer leaked')
     pick(first,miss?1:0)
     need(db.pairs[id].answers[first]===(miss?1:0),'re-selection')
     width()
     pick(1-first,miss?2:0)
     need(pair.tasks.slice(0,2).every((t,i)=>islandMath.source($('choice'+i)).includes(t.prompt)),'双答后原题不完整')
     need(islandMath.source(one('.pair-takeaway')).includes(pair.rule),'missing distinction')
     need(document.querySelectorAll('[data-forecast]:disabled').length===6,'lock both')
     pick(2,miss?1:0)
     const rec=db.pairs[id]
     need(rec.weak===(miss?7:0)&&rec.rounds>0&&rec.best===(miss?0:3),'unexpected result '+JSON.stringify(rec))
     need($('pairOutcome').textContent.includes((miss?'0':'3')+' / 3'),'score')
     need(pair.tasks.every((task,i)=>islandMath.source($('choice'+i)).includes(task.explanation)),'teaching text')
     width()
     need(validPairs(db.pairs),'invalid backup')
   }
 }
 function correct(sub){
    jump('errors/checks/'+sub)
    const n=pendingComparisons().length
    for (let i=0;i<n;i++){
      tap('#checkAgain [data-forecast="0"]')
      need(one('#checkAgain .change-response:not(.revise)'),'marked incorrect')
      tap('#checkAgain .forecast-reveal button')
    }
    need(!pendingComparisons().length,'pending')
    need(comparisonList().every(p=>db.pairs[p.id].best===0),'notebook cannot rewrite scores')
    return n
 }
 window.pairQA={need,one,act,pick,width,fig,sweep,correct}
}"""


def run(browser,url):
    pg = browser.new_page(viewport={'width':375,'height':812},reduced_motion='reduce')
    pg.set_default_timeout(8000)
    errors=[]
    pg.on('pageerror', lambda e: errors.append(e))
    pg.on('response',lambda r: errors.append((r.status,r.url)) if r.status>=400 else None)
    if url==BASE:
        pg.route(BASE+'**',local)
    pg.goto(url,timeout=60000)
    js=pg.evaluate
    def act(k):
        pg.locator('[data-act="'+k+'"]:visible').first.click()
    js("jump('lesson/P15-2')")
    pg.click('.class-after > summary')
    pg.click('#paperPiece > summary')
    act('go:pairs/P/P15-2')
    pg.locator('#choice0 [data-forecast="1"]').press('Enter')
    assert js("db.pairs['P15-2'].answers.join()")== '1,-1,-1'
    order=js("Array.from(document.querySelectorAll('[data-forecast]')).map(b=>b.dataset.forecast).join()")
    pg.reload()
    assert js("document.querySelector('#choice0 [aria-pressed=true]').dataset.forecast")== '1'
    assert js("Array.from(document.querySelectorAll('[data-forecast]')).map(b=>b.dataset.forecast).join()")==order
    act('settings')
    with pg.expect_download() as task:
        act('backup')
    backup=task.value.path()
    state=json.loads(backup.read_text())
    act('close')
    pg.locator('#choice1 [data-forecast="0"]').click()
    pg.locator('#choice2 [data-forecast="0"]').click()
    assert js("db.pairs['P15-2'].best") == 2
    act('settings')
    with pg.expect_file_chooser() as chooser:
        act('restore')
    chooser.value.set_files(backup)
    with pg.expect_navigation():
        act('applyBackup')
    assert js('db.pairs')==state['data']['pairs']
    assert js("""()=>{
      const r=blankPair()
      return validPairs(undefined)&&!validPairs(null)&&!validPairs({'C00-0':r})&&
      ['answers','weak','seed','rounds'].every(k=>!validPairs({'P15-2':{...r,[k]:-1}}))
    }""")
    js(INSTALL)
    js("jump('pairs/C')")
    pg.locator('#pairSearch').fill('2024 重庆 晶胞')
    act('go:pairs/C/C15-2')
    pg.locator('#choice1 .enlarge').click()
    assert 'V' in pg.locator('#paperSheet').text_content()
    pg.locator('[data-tool="in"]').click()
    act('close')
    act('go:pairs/C')
    assert pg.locator('#pairSearch').input_value()=='2024 重庆 晶胞'
    pg.locator('#pairSearch').fill('2024 不可能匹配该字串')
    act('resetCompare')
    assert pg.locator('.pair-tile').count()==80
    groups=js('Object.keys(comparisons)')
    for w in [320,360,375,440,520,760,800,801,900,1024,1140,1280]:
        pg.set_viewport_size({'width':w,'height':810})
        js("""()=>{for(const path of ['P','P/P15-2','C','C/C01-2']){jump('pairs/'+path);pairQA.width()}}""")
    pg.set_viewport_size({'width':320,'height':722})
    for start in range(0,len(groups),10):
        js('g=>pairQA.sweep(g,true)',groups[start:start+10])
    print('PASS',len(groups),'pairs and',len(groups)*2,'labelled figures, sources, edits, reload and backup',flush=True)
    for sub in ('P','C'):
        if not any(k.startswith(sub) for k in groups):
            continue
        js("s=>jump('pairs/'+s)",sub)
        js("pairQA.width()")
        act('compareFilter:weak')
        assert pg.locator('.pair-tile').count()==sum(k.startswith(sub) for k in groups)
        n = js("s=>pairQA.correct(s)",sub)
        assert n == sum(k.startswith(sub) for k in groups)*3
    pg.set_viewport_size({'width':1180,'height':820})
    for start in range(0,len(groups),10):
        js('g=>pairQA.sweep(g,false)',groups[start:start+10])
    assert js("Object.values(db.pairs).every(r=>r.rounds===2&&!r.weak&&r.best===3)")
    assert js("!Object.keys(db.answers).length&&!Object.keys(db.examStudy).length")
    print('PASS',len(groups)*3,'notebook follow-ups, retries and independent scoring.')
    assert not errors,errors[:5]
    pg.close()


if __name__=='__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
        try:
            run(browser,sys.argv[1] if len(sys.argv)>1 else BASE)
        finally:
            browser.close()
