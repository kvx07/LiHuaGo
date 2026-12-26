"""Exercise one learner's round trip from the port to the four landmark missions.

The other quest tests model instrument behaviour. This one observes integration,
not the scientific validity of a key. No remote fetches or user progress.
"""
from datetime import datetime, timezone, timedelta
import json
import os
from playwright.sync_api import sync_playwright
from exercise_all import BASE, local

CLOCK = datetime(2026, 12, 20, 1, tzinfo=timezone.utc)
PILOTS = ['P04-3', 'P05-2', 'C06-2', 'C10-2']
PROMPT = r"""
() => {
  const one=sel=>document.querySelector(sel)
  const all=sel=>Array.from(document.querySelectorAll(sel))
  const need=(flag,why)=>{if(!flag)throw Error(innerWidth+' '+location.hash+' '+why)}
  const tap=sel=>{
    const e=one(sel)
    need(e && e.getClientRects().length && !e.disabled,'not reachable '+sel)
    e.click()
  }
  const choose=n=>tap('[data-quest="'+n+'"]')
  function check(){
    islandMath.typeset(one('#app'))
    need(!one('.katex-error,.math-error') && !islandMath.errors.length,'math')
    need(document.documentElement.scrollWidth<=innerWidth+1,'page overflow')
    for(const el of all('#app button, #app input, #mast button, .quest-illustration svg[role=img]')){
      if(el.closest('.katex'))continue
      const box=el.getBoundingClientRect()
      need(!box.width||box.left>=-1 && box.right<=innerWidth+1,'bounds '+el.outerHTML.slice(0,95))
    }
    need(!one('#app [data-pxf] svg[role=img][aria-label="undefined"]'),'label')
    need(validVoyages(JSON.parse(JSON.stringify(db))),'saved data')
  }
  function here(){
    const [id,n]=args, v=db.voyages[id], stage=Number(n),s=bySkill[id], idx=v.spot
    const key=stage===7?v.paper.key:undefined
    const block=missionSet(s,stage,key)
    const item=block.steps[idx]
    return {id,s,n:stage,idx,v,key,item,record:tripTask(s,stage,idx,key)}
  }
  function answer(test=false){
    const {s,item,n,idx,record}=here()
    const q=item.q
    check()
    need(!record.result,'expected a new answer')
    need(!one('.quest-feedback, .quest-rubric, .worked-figure') && !one('.quest-choice.right'),'premature answer')
    if(item.options) {
      const index=record.order.indexOf(item.key??0)
      choose('pick'+index)
      need(one('.quest-choice.selected').getAttribute('aria-pressed')==='true','selection')
    } else {
      const el=one('#questField')
      el.value=q?.type==='written'?'推导写在纸上，保留原式 <x>。':String(item.answer)
      el.dispatchEvent(new Event('input',{bubbles:true}))
    }
    choose('answer')
    if(q?.type==='written'){
      need(record.result==='grading' && !one('.quest-script x'),'invalid grading')
      if(test)return
      for(const el of all('.quest-rubric input'))el.click()
      choose('assess')
    }
    need(record.result==='correct','answer '+JSON.stringify(record))
    need(record.solo&&record.passed&&!record.weak && one('.quest-feedback.success'),'pass')
    if(q) {
      need(won(q) && stat(q).attempts===record.attempt && stat(q).mode==='mission','unshared exercise')
      need(one('.worked-figure')?.dataset.figureKey===q.key,'no solution plate')
      tap('.worked-figure [data-act="workView:0"]')
      tap('.worked-figure [data-act="workView:1"]')
    }
    check()
  }
  function section({id,n}){
    const s=bySkill[id]
    jump(tripRoute(s,n))
    const total=tripCount(s,n)
    const paper=n===7?tripSaved(s).paper.key:undefined
    for(let j=0;j<total;j++){
      if(j)tap('.quest-response .btn.primary')
      const current=here()
      need(current.n===n && current.idx===j,'resume expected '+n+'.'+j)
      need(current.key===paper,'paper changed')
      if(n===7){
        need(one('.quest-origin button').dataset.act===itemAct(pastItems[paper]),'source')
        need(one('.quest-illustration svg'),'adaptation graphic')
      }
      answer()
    }
    need(tripDone(s,n) && one('.quest-stops button[aria-current=step].stamped'),'incomplete station')
    if(n===7){
      need(!db.originals[paper] && tripSaved(s).passedPaper===paper,'false original grade')
      tap('.quest-followup [data-act^="go:item/"]')
      need(route==='item' && readingOriginal.key===paper,'wrong original')
      jump(tripRoute(s,7))
      need(tripSaved(s).paper.key!==paper,'another paper should be offered')
    }
    return total
  }
  window.portTest={one,all,need,choose,tap,check,here,answer,section}
}
"""

def act(page, code):
    page.locator('[data-act="' + code + '"]:visible').first.click()

def go(page,path):
    page.evaluate("route=>jump(route)",path)

def use(page, command):
    page.locator('[data-quest="' + command + '"]:visible').first.click()

def new_page(browser, errors, w=320, reduced=True):
    page=browser.new_page(viewport={'width':w,'height':846},timezone_id='Asia/Shanghai',
                          reduced_motion='reduce' if reduced else 'no-preference')
    page.clock.set_fixed_time(CLOCK)
    page.set_default_timeout(8000)
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('response',lambda r:errors.append(r.url) if r.status>=400 else None)
    page.route('**/*',lambda r:local(r) if r.request.url.startswith(BASE) else r.abort())
    page.goto(BASE, timeout=90000)
    page.evaluate('document.fonts.ready')
    page.evaluate(PROMPT)
    return page

def portraits(page):
    # Sample the actual face pixels. The pupil and its glint must survive
    # each native resolution, with and without frames, in every palette.
    count = page.evaluate(r"""() => {
      const {player,mini,closeup,wardrobe,blinks}=dockArt
      const {need}=portTest
      need(!islandMotion.enabled() && !Array.from({length:67},(_,i)=>blinks(i,36)).some(Boolean),'paused blink')
      let count=0
      for (const style of wardrobe.style.keys())
      for (const gear of wardrobe.gear.keys())
      for (const hair of wardrobe.hair.keys())
      for (const skin of wardrobe.skin.keys()) {
        const look={style,gear,hair,skin,coat:count%wardrobe.coat.length}
        const sizes=[
          [14,20,5,7,10,blink=>mini(look,14,blink)],
          [20,29,8,10,14,blink=>mini(look,20,blink)],
          [28,40,12,14,19,blink=>player(look,0,blink)],
          [56,80,24,28,gear===2?39:38,blink=>closeup(look,blink)],
        ]
        for(const [width,height,y,left,right,draw] of sizes){
          for(const blink of [false,true]){
            const cv=draw(blink)
            need(cv.width===width && cv.height===height,'sprite size')
            const row=cv.getContext('2d').getImageData(0,y,width,1).data
            for(const x of [left,right]){
              const pupil=row[4*x]<70 && row[4*x+1]<60 && row[4*x+2]<75
              const shine=row[4*x-4]>240 && row[4*x-3]>240 && row[4*x-2]>225
              need(row[4*x+3]===255 && (blink ? !shine : pupil&&shine),
                   'eye '+JSON.stringify([look,width,blink,x]))
            }
          }
        }
        count++
      }
      return count
    }""")
    assert count == 400
    print('PASS', count, 'hair, skin and accessory combinations, four sprite sizes, open and blinking', flush=True)


def intro(page,sub):
    js=page.evaluate
    act(page,'go:arrival')
    assert js("!db.traveler.sound && !islandMotion.enabled()")
    act(page,'tripSound')
    assert js("db.traveler.sound")
    act(page,'tripSound')
    act(page,'go:arrival/inspect/'+sub)
    act(page,'pierReply:'+sub+':1')
    assert js("!db.history.length && document.activeElement.closest('#pierFeedback')!=null")
    act(page,'go:tailor/first/'+sub)
    name='风见<山>与海' if sub=='P' else '  海风来时再算一次题目额外  '
    page.locator('#captain').fill(name)
    for key in ['style','gear','skin','coat','hair']:
        page.locator('[data-palette="'+key+'"][data-tone="1"]').click()
    js("portTest.check()")
    page.locator('#styleForm [type=submit]').click()
    assert js("db.traveler.arrived&&db.traveler.reply===1&&Object.values(tripLook()).every(j=>j===1)")
    assert js("tripName()") == name.strip()[:10]
    assert js("ss()") == sub
    act(page,'pierDiag:'+sub)
    chapter='P05' if sub=='P' else 'C06'
    page.locator('#diagScope').select_option(chapter)
    page.locator('input[name=scopeMode][value=only]').check()
    act(page,'diagnose')
    assert js("code=>currentRun().keys.length===6 && currentRun().keys.every(k=>questions[k].s.code===code)",chapter)
    for j in range(6):
        act(page,'skip')
        act(page,'next' if j<5 else 'finish')
    assert js("db.history.length===6&&db.reports[0].mode==='diagnostic'")
    assert js('currentScope()')=='only-'+chapter
    go(page,'world/'+sub+'/'+('P05-2' if sub=='P' else 'C06-2'))
    js('portTest.check()')
    assert ('码头' if sub=='P' else '锌原子') in page.locator('#portBrief').inner_text()
    page.reload(timeout=90000)
    page.evaluate(PROMPT)
    assert js('tripName()')==name.strip()[:10] and js('validVoyages(db)')
    print('PASS arrival, profile, skip, six diagnostic answers and scope', sub,flush=True)

def instrument(page,id):
    def controls(attribute):
        return lambda key:page.locator('[data-'+attribute+'="'+key+'"]')
    go(page,'quest/'+id+'/2')
    if id=='P04-3':
        for key in ['more','more','launch']:
            controls('qb')(key).click()
    elif id=='P05-2':
        btn=controls('flight')
        for setting in ['12','15']:
            btn('setting').fill(setting)
            btn('launch').click()
            if setting=='12':btn('launch').click()
        assert page.locator('.q-flight-operation').get_attribute('data-phase')=='1'
    elif id=='C06-2':
        controls('part')('b').click()
        for side in ['1','2','1','2']:
            controls('cup')(side).click()
    else:
        eq=controls('eq-act')
        eq('end').click()
        eq('capture').click()
        controls('eq-part')('volume-slider').fill('2.4')
        eq('pick0').click()
    assert page.evaluate("id=>db.voyages[id].operation?.solo",id),id
    assert page.locator('#questExit .done').count()
    page.evaluate("portTest.check()")


def room(page):
    js=page.evaluate
    act(page,'go:arrival')
    act(page,'portSkip:P')
    assert js("db.traveler.arrived && tripName()==='见习员' && !Object.keys(db.voyages).length")
    for w in [320,349,375,488,568,768,941,1024,1440]:
        page.set_viewport_size({'width':w,'height':850})
        js("render();portTest.check()")
        pairs=js("""() => {
            const nodes=[...document.querySelectorAll('[data-site]')]
            return nodes.map(e=>{
              const r=e.getBoundingClientRect()
              return [e.dataset.site, r.x,r.y,r.right,r.bottom]
            })
        }""")
        assert len(pairs)==4
        for i,(id,x,y,u,v) in enumerate(pairs):
            assert u-x>=44 and v-y>=44,(w,pairs)
            for _,a,b,c,d in pairs[i+1:]:
                assert min(v,d)-max(b,y)<=1 or min(u,c)-max(a,x)<=1,(w,pairs)
    page.set_viewport_size({'width':320,'height':850})
    page.locator('[data-site="P04-3"]').click()
    page.locator('#portBrief .btn.primary').click()
    cv=page.locator('#roomStage')
    js("portTest.check()")
    assert js("!Object.keys(db.voyages).length")
    cv.scroll_into_view_if_needed()
    bounds=cv.bounding_box()
    page.mouse.move(bounds['x']+195,bounds['y']+60)
    page.mouse.down()
    page.mouse.move(bounds['x']+124,bounds['y']+60,steps=5)
    page.mouse.up()
    selected = lambda: page.locator('[data-landing][aria-selected=true]').get_attribute('data-landing')
    assert selected()=='2'
    for key,want in [('End','7'),('a','6'),('Home','1'),('d','2'),('ArrowRight','3'),('ArrowLeft','2')]:
        page.keyboard.press(key)
        assert selected()==want,(key,selected())
    page.keyboard.press('Enter')
    assert js("portTest.one('#questDevice')!=null&&args[1]==='2'")
    act(page,'practiceOptions')
    act(page,'go:quest/P04-3')
    page.locator('[data-landing="5"]').click()
    page.locator('[data-landing="5"]').click()
    assert js("args[1]==='5'&&tripMode()==='explore'")
    act(page,'practiceOptions')
    act(page,'tripMode:sprint')
    assert js("args[1]==='6'&&!!portTest.one('#questClock')")
    js("portTest.check()")
    print('PASS map touch targets at nine widths, scene swipe, keyboard, stage launch and sprint',flush=True)

def interrupted(page):
    js=page.evaluate
    go(page,'quest/P04-3/1/1')
    js("portTest.choose('pick'+portTest.here().record.order.indexOf(1))")
    use(page,'answer')
    assert js("portTest.here().record.result==='wrong' && tripCases().length===1")
    use(page,'hint')
    use(page,'adjust')
    assert js("portTest.here().record.help")
    order=js('portTest.here().record.order')
    page.keyboard.press('b')
    act(page,'practiceOptions')
    act(page,'tripMode:focus')
    assert js("portTest.here().record.value") == order[1]
    assert js("!portTest.one('.quest-intro .trip-face')&&portTest.here().record.help")
    page.reload(timeout=90000)
    page.evaluate(PROMPT)
    assert js("portTest.here().record.order") == order
    js("portTest.choose('pick'+portTest.here().record.order.indexOf(0))")
    use(page,'answer')
    assert js("portTest.here().record.passed && !portTest.here().record.solo && tripCases().length===1")
    go(page,'errors/checks/P')
    act(page,'tripRecover:P04-3:1.0')
    assert js("!portTest.here().record.help && portTest.here().record.value==null")
    js("portTest.answer()")
    assert js("!tripCases().length")
    go(page,'quest/P04-3/6/2')
    page.locator('#questField').fill('NaN')
    page.locator('#questField').press('Enter')
    assert page.locator('#questError').inner_text()
    assert js("!stat(questions['P04-3_1']).attempts")
    page.locator('#questField').fill('8/2')
    act(page,'practiceOptions')
    act(page,'tripMode:sprint')
    assert page.locator('#questField').input_value()=='8/2'
    page.locator('#questField').press('Enter')
    assert js("won(questions['P04-3_1'])&&db.history.length===1")
    act(page,'practiceOptions')
    act(page,'tripMode:focus')
    assert js("portTest.here().idx===1&&!!portTest.one('.worked-figure')")
    js("record(questions['P04-3_1'],false,false,3,'review');save();render()")
    assert js("!won(questions['P04-3_1'])&&!portTest.one('.worked-figure')")
    use(page,'show')
    assert js("db.history.length===3&&!!portTest.one('.worked-figure')")
    use(page,'retry')
    js("portTest.answer()")
    assert js("stat(questions['P04-3_1']).corrected&&honorStats().medals[3].earned")
    go(page,'quest/P05-2/6/4')
    js("portTest.answer(true)")
    page.locator('.quest-rubric input').first.check()
    go(page,'log/P')
    act(page,'shelveTrip:P05-2')
    assert js("db.voyages['P05-2'].shelved && activeStudy().every(a=>a.voyage!=='P05-2')")
    go(page,'quest/P05-2/6')
    assert page.locator('.quest-rubric input').first.is_checked()
    page.reload(timeout=90000)
    page.evaluate(PROMPT)
    assert js("!portTest.here().v.shelved && portTest.here().record.result==='grading'")
    use(page,'assess')
    assert js("!won(questions['P05-2_3']) && stat(questions['P05-2_3']).obstacle.points.length===1")
    act(page,'practiceOptions')
    act(page,'jot:P05-2')
    page.locator('#jotField').fill('先找落差 <h>，再看水平位移。')
    page.locator('#saveJot').click()
    page.clock.set_fixed_time(CLOCK+timedelta(days=1))
    go(page,'quest/P05-2/1')
    tip=page.locator('.quest-yesterday')
    tip.locator('summary').click()
    assert '<h>' in tip.inner_text() and not page.locator('.quest-yesterday h').count()
    js("portTest.check()")
    go(page,'quest/C10-2/7')
    key=js('portTest.here().key')
    use(page,'hint')
    js("portTest.choose('pick'+portTest.here().record.order.indexOf(0))")
    use(page,'answer')
    assert js("!portTest.here().v.paper.drill && tripCases().length===1")
    go(page,'errors/checks/C')
    act(page,'tripRecover:C10-2:7.0@'+key)
    assert js("portTest.here().key")==key
    js("portTest.answer()")
    assert js("portTest.here().v.paper.drill&&!portTest.here().v.passedPaper&&!tripCases().length")
    print('PASS hint evidence, commission recovery, transfer between modes, recent practice, self-grading, memo and re-entry',flush=True)


def save_restore(page):
    go(page,'home')
    act(page,'settings')
    with page.expect_download() as download:
        act(page,'backup')
    data=json.loads(download.value.path().read_text())['data']
    js=page.evaluate
    assert js("validVoyages",data)
    assert js("""x=>{
      if(!validVoyages({})||validVoyages({traveler:{name:' '}})||validVoyages({traveler:{mode:'walk'}}))return false
      const bad=task=>validVoyages({voyages:{'P05-2':{tasks:task}}})
      return !bad({'7.0@X':{}})&&!bad({'1.27':{}})&&!bad({'1.0':{value:'-2'}})&&
        !bad({'6.3':{result:'grading'}})&&!bad({'6.3':{points:[33]}})&&
        !bad({'6.0':{order:[0,0,2]}})&&!validVoyages({voyages:{'C10-2':{tasks:{},paper:{key:'bad'}}}})
    }""",data)
    # A different local value verifies that a restore was actually applied.
    js("db.traveler.name='临时';save()")
    with page.expect_file_chooser() as chooser:
        act(page,'restore')
    chooser.value.set_files(download.value.path())
    with page.expect_navigation(timeout=90000):
        act(page,'applyBackup')
    page.evaluate(PROMPT)
    for k in ['traveler','voyages','answers','scope','history','journal']:
        assert js('k=>db[k]',k)==data[k],k
    print('PASS backup and restore, legacy data, malformed keys and grading state',flush=True)

def circuit(page):
    js=page.evaluate
    total=0
    for pid in PILOTS:
        for n in range(1,8):
            if n==2:instrument(page,pid)
            else:total+=js('portTest.section',{'id':pid,'n':n})
        assert js('id=>tripCleared(bySkill[id]).length===7&&tripRepaired(bySkill[id])',pid)
        go(page,'quest/'+pid)
        js('portTest.check()')
    assert js('honorStats().passed')==4 and js('portFlags().every(f=>f===3)')
    go(page,'honors')
    js("portTest.check()")
    act(page,'setCrest:10')
    assert js("honorStats().pin") == 10
    for w in [320,375,760,1280]:
        page.set_viewport_size({'width':w,'height':850})
        js("render();portTest.check()")
        assert js("honorStats().pin") == 10
        go(page,'world/P')
        js("portTest.check()")
        go(page,'honors')
    assert js("db.history.length") == 16
    print('PASS',total,'submissions plus four operations, seven stations, repair, badges and source links',flush=True)
    page.clock.set_fixed_time(CLOCK+timedelta(days=7))
    for pid in PILOTS:
        go(page,'quest/'+pid+'/6')
        assert js('portTest.here().idx')==4
        js('portTest.answer()')
        assert js('id=>mastered(bySkill[id])',pid)
    assert js("honorStats().medals[8].earned")
    print('PASS delayed transfer at day seven and preserved mastery evidence',flush=True)
    save_restore(page)

def multitab(browser,errors):
    context=browser.new_context(viewport={'width':640,'height':864},reduced_motion='reduce')
    context.route(BASE+'**',local)
    first=context.new_page()
    first.on('pageerror',lambda e:errors.append(str(e)))
    first.goto(BASE,timeout=90000)
    old=first.evaluate('initial()')
    old.pop('traveler',None)
    old.pop('voyages',None)
    first.evaluate('old=>localStorage.setItem(keyName,JSON.stringify(old))',old)
    first.reload(timeout=90000)
    assert first.evaluate('tripName()')=='见习员'
    go(first,'quest/P04-3/6/2')
    first.locator('#questField').fill('2')
    second=first.context.new_page()
    second.on('pageerror',lambda e:errors.append(str(e)))
    second.goto(BASE+'#/quest/P05-2/6/2',timeout=90000)
    second.locator('#questField').fill('10')
    first.locator('#questField').fill('4')
    saved=first.evaluate('JSON.parse(localStorage.getItem(keyName)).voyages')
    assert saved['P04-3']['tasks']['6.1']['value']=='4' and saved['P05-2']['tasks']['6.1']['value']=='10'
    go(first,'tailor/home/P')
    first.fill('#captain','白帆')
    first.locator('[data-palette="gear"][data-tone="2"]').click()
    go(second,'home')
    act(second,'settings')
    second.locator('[data-shore="night"]').click()
    first.wait_for_function("shoreSeason()==='night' && document.documentElement.dataset.season==='night'",timeout=5000)
    assert first.input_value('#captain')=='白帆'
    first.locator('#styleForm [type=submit]').click()
    assert first.evaluate("storageOK && tripName()==='白帆' && tripLook().gear===2 && shoreSeason()==='night'")
    second.wait_for_function("tripName()==='白帆' && storageOK && shoreSeason()==='night'",timeout=5000)
    second.close()
    context.close()
    print('PASS legacy startup, simultaneous trip drafts and theme change during fitting',flush=True)

def run(browser):
    errors=[]
    for sub,width in [('P',320),('C',1190)]:
        page=new_page(browser,errors,width)
        intro(page,sub)
        page.close()
        assert not errors,errors
    page=new_page(browser,errors)
    portraits(page)
    room(page)
    interrupted(page)
    save_restore(page)
    page.close()
    assert not errors,errors
    for width in [320,1270]:
        page=new_page(browser,errors,width)
        circuit(page)
        page.close()
        assert not errors,errors
    multitab(browser,errors)
    assert not errors,errors

if __name__=='__main__':
    with sync_playwright() as pw:
        br=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
        run(br)
        br.close()
