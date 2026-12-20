"""Check district geography, keyboard navigation, evidence, calendar and offline PNG exports.

Run python3 tools/districts.py. Use LIHUAGO_RELEASE=1 for the packed build.
All training records in this test live in a fresh, isolated browser context.
"""
import os
from playwright.sync_api import sync_playwright
from exercise_all import BASE, local


SETUP = r"""() => {
  const need=(ok,msg)=>{ if(!ok)throw Error([innerWidth,location.hash,msg].join(' ')) }
  const all=sel=>Array.from(document.querySelectorAll(sel))
  const regions=districtAtlas.regions
  const names='晨曦港口 风车丘陵 云端观测站 雷鸣工坊 琉璃海岸 蒸汽矿区 元素山谷 潮汐研究所 翡翠温室 晶石洞窟 炼金工坊'
  need(regions.map(d=>d.name).join(' ')===names,'districts')
  const codes=regions.flatMap(d=>d.codes),sites=regions.flatMap(d=>districtAtlas.report(d).sites)
  need(new Set(codes).size===59 && codes.length===59,'chapters')
  need(new Set(sites).size===161 && sites.length===161,'sites')
  const emblems=new Set()
  for (const s of sites) {
    const d=districtOf(s)
    need(d.sub===s.sub && d.codes.includes(s.code) && districtOf(s.id)===d && districtOf(s.code)===d,s.id)
    need(!districtMemory(s),'unearned memory '+s.id)
    emblems.add(districtIcon(s,38))
  }
  need(emblems.size===11,'distinct landmarks')
  const div=document.createElement('div')
  for(const svg of emblems) {
    div.innerHTML=svg
    need(div.querySelectorAll('svg[width="38"] path').length>3&&!/NaN|null|undefined/.test(svg),'badge')
  }
  const record=()=>JSON.stringify([db.scope,db.answers,db.voyages,db.history,db.traveler,db.originals])
  const active=()=>document.querySelector('#districtMap [aria-pressed="true"]')
  const dropped=()=>all('#districtMap [data-district]').filter(b=>b.tabIndex===0)
  const focus=id=>{
    const b=active()
    need(b?.dataset.district===id && dropped().length===1 && b.tabIndex===0,'selection '+id)
    need(document.activeElement===b,'keyboard focus '+id)
    need($('districtLog').textContent.includes(b.innerText),'region summary '+id)
  }
  function check() {
    const box=$('districtMap'), sea=box.querySelector('.district-sea')
    box.scrollIntoView({block:'center'})
    const scene=sea.getBoundingClientRect()
    const buttons=all('#districtMap [data-district]'), boxes=[]
    need(buttons.length===11 && dropped().length===1,'targets')
    need(document.documentElement.scrollWidth<=innerWidth+1,'page overflow')
    for (const b of buttons) {
      const id=b.dataset.district
      const self=b.getBoundingClientRect(), text=b.firstElementChild.getBoundingClientRect()
      need(self.width>=43.95 && self.height>=43.95,'minimum size '+id)
      for (const r of [self,text]) {
        const hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)
        need(hit?.closest('[data-district]')===b,'bad target '+id)
        need(r.left>=scene.left-.5 && r.top>=scene.top-.5 && r.bottom<=scene.bottom+.5 && r.right<=scene.right+.5,'clipped '+id)
        for (const old of boxes) {
          const dx=Math.min(old.right,r.right)-Math.max(old.left,r.left)
          const dy=Math.min(old.bottom,r.bottom)-Math.max(old.top,r.top)
          need(dx<.5 || dy<.5,'overlap '+id)
        }
        boxes.push(r)
      }
    }
    const old=record()
    for (const [i,b] of buttons.entries()) {
      b.click()
      focus(regions[i].id)
      const destinations=all('#districtChapters .district-stop')
      const codes=destinations.map(button=>bySkill[button.dataset.act.split('/').pop()]?.code)
      need(codes.join()===regions[i].codes.join(),'chapter targets '+b.dataset.district)
      need(!$('districtChapters').hidden && box.scrollWidth<=box.clientWidth+1,'chapter layout')
    }
    need(record()===old,'preview changed progress')
  }
  window.districtTest={need,check,focus,active,record}
}"""

EVIDENCE = r"""() => {
  const {need}=districtTest
  const s=bySkill['P04-3'],d=districtOf(s),q=s.qs[1]
  const level=()=>districtAtlas.report(d).level
  const input=(item,correct=true,help=false)=>record(item,correct,help,8,'mission')
  input(s.qs[0],true,true)
  need(level()===0 && !districtMemory(s),'hint only')
  input(q,false)
  need(level()===0 && districtMemory(s).includes('订正'),'miss')
  input(q)
  need(level()===1 && districtMemory(s).includes('改对'),'correction')
  for(const item of s.qs)input(item)
  need(level()===2,'historical pass')
  input(q,false)
  need(!complete(s) && level()===2 && districtMemory(s).includes('订正'),'preserve pass')
  for(const skill of districtAtlas.report(d).sites)for(const item of skill.qs)input(item)
  need(level()===3,'all historical passes')
  const t=bySkill['C11-4']
  tripState(t).operation={day:today(),note:'',solo:true}
  need(districtAtlas.report(districtOf(t)).level===1 && districtMemory(t).includes('独立完成'),'operation')
  const p=bySkill['P07-1']
  input(p.qs[0])
  stat(p.qs[0]).first=today()-8
  input(p.transfer)
  need(districtMemory(p).includes('一周'),'delayed transfer')
  db.traveler.name='岚舟'
  db.scope.P='only-P04'
  stat(q).due=today()-1
  jump('world/P/'+s.id,true)
  need(districtTest.active().dataset.level==='3' && $('districtLog').innerText.includes('全区金旗'),'earned flag')
  const retry=()=>document.querySelector('.district-review')
  need(retry()?.dataset.act==='retry:'+q.key,'due destination')
  document.querySelector('[data-district="sky"]').click()
  need(!retry(),'review outside range')
  document.querySelector('[data-district="mill"]').click()
  need($('districtLog').innerText.includes('范围外'),'out of scope')
  return districtTest.record()
}"""

CALENDAR = r"""() => {
  const {need}=districtTest
  const when=m=>districtAtlas.season(new Date(2026,m-1,15))
  need([3,6,9,12].map(m=>when(m).key).join('')==='春夏秋冬','calendar')
  need(when(6).term==='毕业季' && when(9).term==='开学季','school year')
  const stamps=new Set()
  for(const name of ['night','spring','christmas','island']){
    db.traveler.season=name
    jump('world/P/P04-3',true)
    if(name!=='island')need(when(10).key===name,'season override')
    stamps.add($('districtMap').querySelector('canvas').toDataURL())
    jump('course/P04',true)
    need($('bookMap').querySelector('[aria-pressed=true]').getAttribute('aria-label').includes('风车丘陵'),'book landmark')
  }
  need(stamps.size===4,'distinct palette')
  jump('home',true)
  need($('routeMap').querySelectorAll('.dock[aria-label*="，"]').length>0,'route marker')
  jump('world/P/P04-3',true)
}"""


def test(page):
    js=page.evaluate
    js(SETUP)
    js(CALENDAR)
    before=js('districtTest.record()')
    for width in [320,375,480,540,590,640,768,1024,1366]:
        page.set_viewport_size({'width':width,'height':1400})
        js('() => new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(() => ok(true))))')
        js('districtTest.check()')
    print('PASS 11 districts, 59 chapters, 161 sites, 9 widths, themes and chapter maps',flush=True)
    for width in [1140,320]:
        page.set_viewport_size({'width':width,'height':760})
        page.locator('[data-act=locateDistrict]').click()
        js("districtTest.focus('mill')")
        for k,d in [('Home','port'),('ArrowRight','mill'),('End','still'),('ArrowRight','port')]:
            page.keyboard.press(k)
            js('id=>districtTest.focus(id)',d)
        page.keyboard.press('ArrowDown')
        js("districtTest.focus(innerWidth>600?'ore':'coil')")
        page.keyboard.press('Enter')
        assert page.locator('#districtChapters').is_visible()
        page.locator('[data-district="ore"]').click()
        page.locator('#districtChapters .district-stop').first.click()
        assert js("ss()==='C' && args[1].startsWith('C01')")
        js("jump('world/P/port/P04-3',true)")
        page.locator('[data-site="C06-2"]').click()
        assert js("ss()==='P' && districtTest.active().dataset.district==='tide'")
        js("jump('world/P/P04-3',true)")
    assert js('districtTest.record()')==before
    for width,height in [(320,480),(532,592)]:
        page.set_viewport_size({'width':width,'height':height})
        js("jump('world/C/C25-2',true)")
        page.locator('[data-act=locateDistrict]').click()
        js("districtTest.focus('still')")
        assert js("document.activeElement.firstElementChild.getBoundingClientRect().bottom<=innerHeight+1")
    page.set_viewport_size({'width':320,'height':760})
    print('PASS keyboard, chapter links, free harbour and no fabricated progress',flush=True)
    proof=js(EVIDENCE)
    page.locator('[data-act="districtPhoto"]').click()
    img=page.locator('.district-photo img')
    assert '岚舟' in img.get_attribute('alt')
    page.locator('.district-photo input').uncheck()
    assert '岚舟' not in img.get_attribute('alt')
    first=img.get_attribute('src')
    page.locator('.district-style button').last.click()
    assert '毕业纪念' in img.get_attribute('alt') and first!=img.get_attribute('src')
    assert js("$('modal').scrollWidth<=$('modal').clientWidth+1")
    with page.expect_download() as received:
        page.locator('.district-photo a').click()
    png=received.value.path().read_bytes()
    assert png[:8]==b'\x89PNG\r\n\x1a\n'
    assert [int.from_bytes(png[j:j+4],'big') for j in (16,20)]==[1536,888]
    page.keyboard.press('Escape')
    assert js('districtTest.record()')==proof
    page.locator('.district-review').click()
    assert js("route==='quest' && args[0]==='P04-3' && args[1]==='6'")
    print('PASS earned map changes, due review, name opt-out and local 1536 × 888 PNG',flush=True)


def run(browser):
    errors=[]
    page=browser.new_page(viewport={'width':1140,'height':920},reduced_motion='reduce')
    try:
        page.route(BASE+'**',local)
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.goto(BASE+'#/world/P/P04-3',timeout=90000)
        test(page)
        assert not errors,errors[:5]
    finally:
        page.close()


if __name__=='__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
        try:
            run(browser)
        finally:
            browser.close()
