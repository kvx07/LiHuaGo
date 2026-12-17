"""Leave and remount the bench at intermediate steps, then check a real reload and a backup."""
import json
import os
import sys
from playwright.sync_api import sync_playwright
from exercise_all import BASE,local
from study import CHEMISTRY

PERSIST=r"""([start,end,seq])=>{
  let index,checks=0
  const need=(b,name)=>{if(!b)throw Error(index+' '+name)}
  const field=s=>document.querySelector('#practical '+s)
  const press=s=>{const b=field(s);need(!!b&&!b.disabled,'disabled '+s);b.click()}
  const act=s=>press('[data-op="'+s+'"]')
  const ph=s=>press('[data-ph-op="'+s+'"]')
  const set=(el,v)=>{
    if(el.type==='checkbox')el.checked=v==='true'
    else el.value=v
    el.dispatchEvent(new Event(el.tagName==='SELECT'||el.type==='checkbox'?'change':'input',{bubbles:true}))
  }
  function observe(){
    return JSON.stringify([
      Array.from($('practical').querySelectorAll('input,select,button'),e=>[e.getAttribute('aria-label'),e.value,e.checked,e.disabled]),
      field('.cp-figure,.ph-figure')?.innerHTML,
      ...['.cp-goal','.cp-state','.cp-metrics','.cp-findings','.cp-explain','.ph-keys','.ph-note','.ph-ask span','.all-observations'].map(s=>field(s)?.textContent)
    ])
  }
  function remount(){
    const before=observe()
    need(validBenches(db.benches),'bad snapshot '+JSON.stringify(db.benches[index]).slice(0,300))
    jump('home')
    db=Object.assign(initial(),JSON.parse(localStorage.getItem(keyName)))
    jump('lab/experiment/'+index)
    const after=observe()
    if(before!==after){
      let i=0
      while(i<before.length&&before[i]===after[i])i++
      throw Error('Bench '+index+' diff at '+i+' from '+before.substring(i-50,i+120)+' TO '+after.substring(i-50,i+120))
    }
    checks++
  }
  for(index=start;index<end;index++){
    jump('lab/experiment/'+index)
    if(index<21){
      if(index===10){ph('zero');remount();set(field('[data-ph-key="link"]'),1)}
      else if(index===14)ph('align')
      else{
        const first=field('[data-ph-key]')
        set(first,first.type==='range'?first.max:first.options.length-1)
      }
      ph('save')
      set(field('.ph-ask input'),'1/4')
      remount()
      need(field('.ph-ask input').value==='1/4','draft not saved')
      ph('reset')
      ph('save')
      ph('save')
      need(db.benches[index].rows.length===2,'duplicate measurement')
      remount()
      ph('return1')
      remount()
    }else{
      for(const [j,task] of seq[index-21].split(' ').entries()){
        const [k,v]=task.split('=')
        if(v==null)act(k)
        else set(field('[data-cp="'+k+'"]'),v)
        if(j===0)press('[data-observe]')
        remount()
      }
      need(db.practicalDone[index],'evidence not restored')
      press('[data-observe]')
      const frame=field('.cp-figure').innerHTML,observations=field('.cp-findings').textContent
      act('reset')
      need(db.benches[index].rows.length>=2,'measurements deleted')
      remount()
      press('[data-restore-row="0"]')
      need(field('.cp-figure').innerHTML===frame&&field('.cp-findings').textContent===observations,'restore row')
      remount()
    }
    need(document.documentElement.scrollWidth<=innerWidth+1,'width')
  }
  return checks
}"""

def run(browser,url):
    pg=browser.new_page(viewport={'width':320,'height':760},reduced_motion='reduce')
    failures=[]
    pg.on('pageerror',lambda e:failures.append(str(e)))
    pg.on('response',lambda r:failures.append(str(r.status)+' '+r.url) if r.status>=400 else None)
    if url==BASE:
        pg.route(BASE+'**',local)
    pg.goto(url,timeout=90000)
    pg.set_default_timeout(6000)
    js=pg.evaluate
    count=0
    for i in range(0,39,3):
        count+=js(PERSIST,[i,i+3,CHEMISTRY])
    print('PASS',count,'intermediate restores across all 39 labs',flush=True)
    js("jump('lab/experiment/33')")
    snapshot=js('db.benches[33]')
    pg.reload()
    assert js("db.benches[33]")==snapshot
    assert '0.05005' in pg.inner_text('.cp-metrics')
    pg.click('[data-op=reset]')
    pg.click('[data-op=near]')
    for _ in range(4):
        pg.click('[data-op=tenth]')
    pg.reload()
    assert '19.90' in pg.inner_text('.cp-metrics')
    pg.click('[data-op=tenth]')
    pg.click('[data-op=drop]')
    pg.click('[data-op=wait]')
    assert '0.05005' in pg.inner_text('.cp-metrics')
    pg.click('#mast [data-act=settings]')
    with pg.expect_download() as d:
        pg.click('[data-act=backup]')
    obj=json.loads(d.value.path().read_text())
    with pg.expect_file_chooser() as f:
        pg.click('[data-act=restore]')
    f.value.set_files(d.value.path())
    with pg.expect_navigation():
        pg.click('[data-act=applyBackup]')
    assert js('db.benches')==obj['data']['benches']
    assert not failures,failures[:5]
    pg.close()
    print('PASS titration at 19.90 mL, completion at 20.02 mL and backup restore.')

if __name__=='__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
        try:
            run(browser,sys.argv[1] if len(sys.argv)>1 else BASE)
        finally:
            browser.close()
