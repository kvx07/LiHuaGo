"""Cross-check apparatus readings against the geometry actually shown in the browser."""
import os
from playwright.sync_api import sync_playwright
from exercise_all import BASE, local

EVIDENCE = r"""() => {
  const need = (ok, what) => { if (!ok) throw Error(location.hash + ' ' + what) }
  const select = s => $('practical').querySelector(s)
  const ctrl = k => select('[data-cp="'+k+'"],[data-ph-key="'+k+'"]')
  const edit = (k, v) => {
    const c=ctrl(k)
    if (c.type==='checkbox') c.checked = v
    else c.value=v
    c.dispatchEvent(new Event(c.type==='range'?'input':'change',{bubbles:true}))
  }
  const act = key => {
    const b=select('[data-op="'+key+'"]')
    need(b && !b.disabled,key)
    b.click()
  }
  const fig = () => select('svg[data-bench]')
  const labels = () => [...fig().querySelectorAll('text')]
  const label = text => labels().find(n=>n.textContent===text)
  const dot = (x,r) => fig().querySelector('circle[cx="'+x+'"][r="'+r+'"]')
  const y = e => +e.getAttribute('cy')
  jump('lab/experiment/21')
  act('reset')
  for (let level=-2;level<=2;level++) {
    edit('level',level)
    const low=y(dot(253,3.1))
    const meniscus=fig().querySelector('path[d^="M200 "][d*="Q253"]')
    const [,side,,middle]=meniscus.getAttribute('d').match(/[0-9.]+/g).map(Number)
    need(low === (side+middle)/2 && low === 102-17*level,'flask '+level)
  }
  jump('lab/experiment/27')
  act('reset')
  act('close')
  need(label('电子 e⁻'),'electron')
  const deflection = () => parseFloat(fig().querySelector('path[d^="M0 12L"]').getAttribute('d').split('L')[1])
  need(deflection()>0,'right deflection')
  edit('reverse',true)
  need(label('电子 e⁻') && deflection()<0,'reversed leads')
  edit('conventional',true)
  need(label('约定电流 I'),'current')
  act('open')
  need(!label('约定电流 I') && label('开关断开'),'open')
  jump('lab/experiment/33')
  let count=0
  function titration(reading, bubble=false) {
    const read=(reading+30)/100
    need(label(read.toFixed(2)+' mL'), 'reading '+read)
    const low=y(dot(272.5,2.6))
    const ticks=labels().filter(n=>n.getAttribute('x')==='208')
    need(ticks.length>=2,'ticks')
    for (const n of ticks) {
      const v=Number(n.textContent)
      const tickY=Number(n.getAttribute('y'))-4
      need(0<=v && v<=25 && Math.abs(read-(v+(low-tickY)/230))<1e-6,'tick '+read+' '+v)
    }
    const values=[...$('practical').querySelectorAll('.cp-metrics strong')].map(e=>e.textContent)
    need(values[1]===(Math.max(0,reading-(bubble?10:0))/100).toFixed(2)+' mL','tip '+reading)
    count++
  }
  for(const air of [false,true]){
    act('reset')
    edit('air',air)
    titration(0,air)
    for(let i=1;i<=6;i++){act('drop');titration(i*2,air)}
    act('near')
    titration(1950,air)
    for(let i=1960;i<=2000;i+=10){act('tenth');titration(i,air)}
    for(let i=2002;i<=2020;i+=2){
      act('drop')
      titration(i,air)
      if(i===(air?2012:2002)){
        need(label('浅粉红色'),'endpoint')
        act('wait')
        need(select('.cp-explain')&&label('已振荡并观察 30 s'),'stable')
      }
    }
    for(let i=2030;i<=2470;i+=10){act('tenth');titration(i,air)}
    need(select('[data-op=drop]').disabled,'end of scale')
  }
  return count
}"""

def run(browser):
    for width in (320, 1100):
        page = browser.new_page(viewport={'width':width,'height':840}, reduced_motion='reduce')
        errors = []
        page.on('pageerror', lambda e:errors.append(str(e)))
        page.route(BASE+'**', local)
        page.goto(BASE, timeout=90000)
        count = page.evaluate(EVIDENCE)
        page.evaluate("jump('lab/experiment/28')")
        figure=page.locator('.cp-figure')
        figure.scroll_into_view_if_needed()
        box=figure.bounding_box()
        x,y=box['x']+.28*box['width'],box['y']+.46*box['height']
        spin=page.locator('[data-cp="spin"]')
        page.mouse.move(x,y)
        page.mouse.down()
        page.mouse.move(x+.4*box['width'],y,steps=6)
        page.mouse.up()
        final=spin.input_value()
        assert final!='20' and page.evaluate("db.benches[28].live.fields.spin")==int(final)
        assert not page.locator('#modal').evaluate('el=>el.open')
        page.mouse.click(x,y)
        assert page.locator('#modal').evaluate('el=>el.open')
        page.keyboard.press('Escape')
        page.reload()
        assert spin.input_value()==final
        assert not errors,errors[:5]
        page.close()
        print('PASS',width,'px, flask, current,',count,'burette readings, molecule drag, zoom and reload.')

if __name__=='__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
        try:
            run(browser)
        finally:
            browser.close()
