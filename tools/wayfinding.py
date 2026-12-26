"""Check visible navigation, real dates, and the seven-day charts using an isolated clock."""
from datetime import datetime, timezone
import os
import sys
from playwright.sync_api import sync_playwright
from exercise_all import BASE, local
from pairs import INSTALL

NAV = r"""()=>{
  const {one,need}=pairQA
  const header=one('#mast .top')
  const items=[...document.querySelectorAll('#mast nav a')]
  need(items.length===4 && items.map(a=>a.innerText).join('/')==='学习台/课程/练习/复习','labels')
  need(header.scrollWidth<=header.clientWidth+1,'header overflow')
  let edge=0
  for(const a of items){
    const svg=a.querySelector('svg.waymark')
    need(svg?.getAttribute('aria-hidden')==='true'&&a.textContent.trim(),'navigation asset')
    const box=a.getBoundingClientRect(),art=svg.getBoundingClientRect(),t=a.lastElementChild.getBoundingClientRect()
    need(box.height>=44&&box.width>=40&&box.left>=edge-1&&box.right<=innerWidth,'button '+a.textContent)
    need(art.left>=box.left-1&&t.left>=box.left-1&&t.right<=box.right+1,'label bounds')
    need(art.right<=t.left+1||art.bottom<=t.top+1,'collision')
    edge=box.right
  }
  need(document.querySelectorAll('#mast nav [aria-current=page]').length===1,'highlight')
  need(new Set(items.map(a=>a.querySelector('svg').innerHTML)).size===4,'reused asset')
  for(const path of document.querySelectorAll('.waymark path'))need(CSS.supports('color',path.getAttribute('fill')),'missing colour')
}"""
WEEK=r"""full=>{
 const {need,one,act,width}=pairQA
 db=initial()
 const now=today()
 if(full){
    const s=bySkill['P01-1']
    record(s.qs[0],false,false,1,'lesson')
    db.activity['P'+(now-1)+'-recall']=[1,1]
    db.activity['C'+(now-2)+'-recall']=[2,2]
    db.memory['P01-1']={day:now,due:now+1,level:1}
    db.memory['P01-2']={day:now,due:now+6,level:2}
 }
 jump('home')
 const days=[...document.querySelectorAll('.week button')]
 need(days.length===7&&days.at(-1).getAttribute('aria-current')==='date','past days')
 need(days.filter(b=>b.querySelector('.way-stamp')).length===(full?2:0),'stamps')
 width()
 days.at(-2).click()
 need(one('.day-cell[aria-pressed=true]').dataset.act==='chooseDay:'+(now-1),'log')
 need(document.querySelectorAll('.day-cell .way-stamp').length===(full?2:0),'month')
 width()
 jump('review')
 const next=[...document.querySelectorAll('.due-days button')]
 need(next.length===7&&next.map(b=>b.querySelector('b').innerText).join()==='29,30,31,1,2,3,4','new year')
 need(!!one('.week-cove')===!full,'empty illustration')
 if(full){
   need(one('.chart-label small').innerText.includes('3')&&one('.chart-label small').getClientRects().length,'total')
   need(next[1].querySelector('.due-count').textContent==='2','mixed')
   need(next[1].querySelector('.day-chart i').style.height==='50%','types')
   need(next[6].querySelector('.due-count').textContent==='1','last day')
 }
 width()
 for(const [idx,b] of next.entries()){
   b.click()
   need($('modal').open&&$('modalTitle').textContent.includes(dayStamp(now+idx)),'date details')
   need($('modal').clientWidth+2>=$('modal').scrollWidth,'agenda details width')
   closePop()
 }
 jump('home')
}"""

def run(browser,url):
    p=browser.new_page(viewport={'width':1366,'height':820},reduced_motion='reduce',timezone_id='Asia/Shanghai')
    p.clock.set_fixed_time(datetime(2026,12,29,2,tzinfo=timezone.utc))
    errors=[]
    p.on('pageerror',lambda err:errors.append(str(err)))
    if url==BASE:p.route(BASE+'**',local)
    p.goto(url,timeout=60000)
    p.evaluate(INSTALL)
    p.evaluate("document.fonts.ready")
    widths=[320,336,350,375,390,414,520,566,567,640,730,731,768,850,851,884,885,912,965,966,1000,1001,1051,1149,1150,1440]
    for w in widths:
        p.set_viewport_size({'width':w,'height':820})
        p.evaluate(NAV)
        if w in (320,390,731,1440):
            p.click('nav a[href="#/exams"]')
            p.click('.practice-choices [data-act$="/all"]')
            assert p.evaluate("""()=>{
              const h=document.querySelector('#app .pagehead h1')
              return h.innerText.endsWith('真题库') && h.offsetHeight<=1.8*parseFloat(getComputedStyle(h).fontSize)
                && document.documentElement.scrollWidth<=innerWidth+1
            }"""), ('archive title wrapped',w)
            for tab,child in [('course','lab'),('review','errors')]:
                p.click('nav a[href="#/'+tab+'"]')
                selector='.pagehead [data-act="go:'+child+'"]'
                assert p.locator(selector+' svg.waymark').is_visible(), (child,w)
                p.click(selector)
                assert p.evaluate('route')==child
                assert p.locator('nav a[aria-current]').get_attribute('href')=='#/'+tab
                p.evaluate(NAV)
            p.click('nav a[href="#/home"]')
        if w in [320,350,375,390,731,768,885,912,1440]:
            for full in (False,True):
                p.evaluate(WEEK,full)
        assert not errors,errors
    p.locator('nav a').last.hover()
    assert p.evaluate("getComputedStyle(document.querySelector('nav a:last-child svg')).animationName==='none'")
    assert p.locator("nav a:last-child .way-detail").first.evaluate("(el)=>getComputedStyle(el).opacity==='0'")
    p.emulate_media(reduced_motion='no-preference')
    for a in p.locator('nav a').all():
        before=a.locator('svg').bounding_box()
        a.hover()
        p.wait_for_timeout(340)
        assert before==a.locator('svg').bounding_box(), "movement"
        assert a.evaluate("a=>[...a.querySelectorAll('.way-detail')].length===3&&[...a.querySelectorAll('.way-detail')].every(e=>getComputedStyle(e).opacity==='1')")
    mark=p.locator('#mast .logo')
    still=mark.bounding_box()
    mark.hover()
    phases=p.evaluate("""()=>{
      const mark=document.querySelector('#mast .logo')
      const turns=mark.getAnimations({subtree:true})
      if(turns.length!==3)return []
      return [0.28,0.54,0.77].map(t=>{
        for(const a of turns){
          a.pause()
          a.currentTime=a.effect.getTiming().duration*t
        }
        const lens=mark.querySelector('.port-light')
        return [new DOMMatrix(getComputedStyle(lens,'::before').transform).a,+getComputedStyle(lens,'::after').opacity]
      })
    }""")
    assert len(phases)==3 and phases[0][0]<-.9 and abs(phases[1][0])<.01 and phases[2][0]>.9,phases
    assert phases[1][1]>max(phases[0][1],phases[2][1]) and still==mark.bounding_box()
    # Read the motion preference between notification and paint, as a
    # running animation would. Its value and the CSS class must agree.
    check_change = """async reduced=>{
        for(let i=0;i<12;i++){
           if(islandMotion.enabled()!==reduced && document.body.classList.contains('still')===reduced)
             return true
           await new Promise(resolve=>requestAnimationFrame(resolve))
        }
        return false
    }"""
    for _ in range(3):
        p.emulate_media(reduced_motion='reduce')
        assert p.evaluate(check_change, True)
        assert not mark.evaluate("m=>m.getAnimations({subtree:true}).length")
        p.emulate_media(reduced_motion='no-preference')
        assert p.evaluate(check_change, False)
    # Pause through the stored user preference, as in the actual UI.
    p.evaluate("islandMotion.toggle()")
    assert p.evaluate("db.motion==='pause' && document.body.classList.contains('still')")
    p.mouse.move(20,200)
    mark.hover()
    assert not mark.evaluate("m=>m.getAnimations({subtree:true}).length")
    assert p.locator("nav a:last-child .way-detail").first.evaluate("(el)=>getComputedStyle(el).opacity==='0'")
    print('PASS',len(widths),'widths, four primary links and reachable lab and error pages, reduced motion, check-ins, empty and mixed weeks, year boundary.')
    p.close()

if __name__=='__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),headless=True)
        run(browser,sys.argv[1] if len(sys.argv)>1 else BASE)
        browser.close()
