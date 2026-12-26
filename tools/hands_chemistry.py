"""Offline interaction checks for the chemistry workbenches.

Run with python3 tools/hands_chemistry.py. Set LIHUAGO_RELEASE=1 for index.html.
The expected answers here are independent of the module's validation logic.
"""
from exercise_all import BASE, local, sync_playwright


# key, actions for an unsuccessful attempt, steps of a complete solution
CASES = """
C08-2 yield0 yield3 fraction1 den1
C08-3 pct3 pct4 sign0 cap1
C22-1 usesLess usesMore*2 once1
C23-1 better0 b0 better0 proof1
C25-3 hot1 air0 same0
C02-3 unit0 unit1 electrons2
C02-4 molMore molMore twice0
C03-2 partsMore partsMore*3 solid1 oxidation1
C05-4 naMore naMore*2 caMore*3 mass2
C16-1 HMore CMore*2 HMore*6 OMore
C07-3 both0 iodine1 alk1 cu1 both1
C19-1 gluMore gluMore*6 fruMore*2 waterMore*4
C19-2 break0 break0 break2 partsMore*3 waterMore*2
C19-3 totalMore totalMore*12 h3
C20-1 order0 sizeMore order1 carbon1
C20-2 break0 break0 break1 break2 partsMore*4 waterMore*3
C12-2 electron1 electron0 ion0 charge1
C12-3 doseMore wire1 doseMore*2 bath1
C12-4 gap0 gap1 anode1 faster1
C06-1 type1 type0 reason1 ea3
C09-1 type1 cat1 type0 catalyst1 ea3
C09-2 reverse1 rev1 reverse0 oxygen0
C09-3 sum0 cup1 loss1 sum1 bias1
C04-1 electronMore electronMore*2 which1
C04-2 pick0 pick1 pick3 pick0 pick2 why0
C13-1 box03 box03 box11 box21
C13-2 jump0 jump1 outerMore*2 who1
C01-1 run1 kind1 run1 again0
C01-3 place0 place2 place4 place0 place1
C02-5 place1 place2 place4 place0 place3
C05-3 place0 place1 place2 place4 place0
C16-3 which0 parts3 which1
C25-1 place0 place2 place3 place0 place1
C01-2 factor1More factor1More*2 factor2More*2 factor5More*2
C01-4 factor1More factor1More*5 factor2More*8 factor4More*5 factor5More*4
C02-1 factor1More factor1More*2 factor2More*2 factor3More
C02-2 factor0More factor0More*2 factor1More*2
C03-1 factor1More factor1More*2 factor2More*3
C05-1 factor1More factor1More factor2More*2 factor4More*2 factor5More*4
C05-2 factor0More factor0More*3 factor1More factor2More*2
C12-1 factor2More factor1More*2 factor2More*4 factor3More*4
C25-2 factor2More factor1More*5 factor2More*6 factor4More*5
C04-3 singleMore singleMore*3 sharedMore*3
C06-2 electron1 switch pass electron0 anion0 up view1
C06-3 move1 graph1 at3 move2 flux1
C07-1 tile3 tile2 tile1
C07-2 tile3 tile1 tile3
C08-1 agent1 agent0 bin01 bin11 bin22
C10-1 move1 move0 ratioMore*2
C10-2 move0 quotient2 move1 at3
C10-3 move0 instant2 move2
C10-4 move1 kt0 move0
C11-1 dil0 dil2 alpha0 hydrogen1
C11-2 who0 who1 path0
C11-3 zMore zMore*2 a0
C11-4 vol2 vol3 ph2 where1
C11-5 test2 mix1 test0
C14-1 directionsMore layers1 directionsMore*3 loneMore shape2 right
C14-2 sigmaMore sigmaMore*2 piMore*2
C14-3 side1 side0 polar0
C15-1 shareMore adjMore*4 shareMore*2 nMore*2
C15-2 den0 kind3 right den1 totalMore*4
C15-3 exp2 totalMore*4 exp1
C15-4 contact0 bond localMore*8 contact2
C15-5 coordMore coordMore*6 ligMore*6
C16-2 same2 same0 same4 nHMore*6
C17-1 same3 same0 same4 nClMore*4
C17-2 side1 side0 rotate1
C17-3 phase2 phase1 carbonMore*7 hydrogenMore*5
C18-1 tile0 tile2 tile1
C18-2 tile0 tile2 tile1
C18-3 tile1 tile2 tile0
C18-4 tile0 tile1 tile0
C18-5 tile0 tile2 tile1
C21-1 agent1 agent0 bin01 bin12 bin21
C24-1 agent0 agent1 bin02 bin11 bin21
C24-2 agent0 agent2 bin02 bin11 bin21
C24-3 water3 water2 layer1
C26-1 reducedMore oxygenMore*3 reducedMore*2
C26-2 move0 move1 nB1 back1
"""

CHECK = r"""([actions,width,all])=>{
  const lab=()=>document.querySelector('#handsLab')
  let id,phase
  const assert=(ok,...details)=>{if(!ok)throw Error([id,phase,...details].join(" / "))}
  const press=key=>{
    const [action,count='1']=key.split('*')
    for(let i=0;i<+count;i++){
      const b=lab().querySelector('[data-act="hChem:'+action+'"]')
      assert(b&&!b.disabled&&b.getClientRects().length,'missing',action)
      b.click()
    }
  }
  const audit=where=>{
    phase=where
    const modal=document.querySelector('#modal')
    assert(validHands(db.hands),'invalid state')
    assert(lab().dataset.id===id&&lab().querySelector('.hc-book'),'wrong site')
    assert(modal.open && modal.scrollWidth<=modal.clientWidth+1,'overflow',modal.scrollWidth,modal.clientWidth)
    assert(lab().scrollWidth<=lab().clientWidth+1,'inner overflow')
    assert(!lab().querySelector('.math-error,.katex-error')&&!islandMath.errors.length,'bad equation')
    assert(!/NaN|undefined|Infinity/.test(lab().innerHTML),'invalid value')
    for(const b of lab().querySelectorAll('button')){
      const r=b.getBoundingClientRect()
      assert(r.height>=36&&r.left>=0&&r.right<=width+1,'button geometry',b.dataset.act,JSON.stringify(r))
      assert(b.scrollWidth<=b.clientWidth+2,'button label',b.innerText)
    }
    for(const s of lab().querySelectorAll('svg[role="img"]')){
      const b=s.getBoundingClientRect(),others=[]
      assert(s.hasAttribute('aria-label'),'no diagram title')
      for(const el of s.querySelectorAll('text')){
        const q=el.getBoundingClientRect()
        assert(q.left>=b.left-1&&q.right<=b.right+1&&q.top>=b.top-1&&q.bottom<=b.bottom+1,'clipped',el.textContent)
        for(const [text,box] of others){
          const overlap=(l,r)=>Math.min(q[r],box[r])-Math.max(q[l],box[l])
          assert(overlap('top','bottom')<2||overlap('left','right')<2,'labels overlap',text,el.textContent)
        }
        others.push([el.textContent,q])
      }
    }
  }
  const errors=[]
  const keys=Object.keys(modelDecisions).filter(id=>id.startsWith('C')&&chemistryHands(bySkill[id]))
  const listed=actions.map(row=>row[0])
  for(const k of keys)if(!listed.includes(k))errors.push(k+' no check')
  const base=JSON.stringify(db.answers)
  for(const row of actions){
    id=row[0]
    phase='initial'
    try{
      assert(keys.includes(id),'not registered')
      handsState(bySkill[id]).variant=0
      handlers.hands(id)
      press('reset')
      audit('fresh')
      if(id==='C01-2'){
        // Every positive k in this family balances every bar, but only
        // k=2 also satisfies the given acid/base stoichiometry.
        for(let k=1;k<=9;k++){
          for(const j of [1,2,5])press('factor'+j+'More')
          press('verify');audit('neutralisation k='+k)
          const expected=k===2
          assert(!!lab().querySelector('[data-outcome=pass]')===expected&&db.hands[id].last.ok===expected,
            'invalid ion ratio')
          if(!expected)assert(lab().querySelector('[data-outcome=retry]')?.innerText.includes('来源'),
            'missing source-ratio feedback')
        }
        press('reset')
      }
      if(id==='C06-2'){
        const caption=()=>lab().innerText
        assert(!caption().includes('已经析出'),'deposit before first charge')
        press('switch');press('bridge');audit('bridge disconnected')
        assert(caption().includes('离子通路中断')&&!caption().includes('已经析出'),'no bridge')
        press('bridge');press('pass');press('bridge');audit('bridge removed after current')
        assert(caption().includes('已经析出的铜')&&caption().includes('0.65 g'),'deposit lost')
        press('reset')
      }
      if(all){
        press(row[1]);press('verify');audit('initial misconception')
        assert(lab().querySelector('[data-outcome=retry]')&&db.hands[id].last.ok===false,'false pass')
        press('reset')
      }
      for(const act of row.slice(2))press(act)
      audit('attempt')
      press('verify')
      audit('verified')
      assert(lab().querySelector('[data-outcome=pass]')&&db.hands[id].last.ok===true,'failed',lab().querySelector('.hc-result')?.innerText)
      const data=JSON.stringify(db.hands[id])
      closePop()
      handlers.hands(id)
      assert(JSON.stringify(db.hands[id])===data,'resume')
      press('hint');audit('hint')
      if(lab().querySelector('[data-act="hChem:other"]')){
        press('other')
        audit('other')
      }
      closePop()
    }catch(e){errors.push(e.message);closePop()}
  }
  assert(JSON.stringify(db.answers)===base,'changed independent record')
  return [keys.length,errors]
}"""


def main():
    actions = [line.strip().split() for line in CASES.strip().splitlines() if line.strip()]
    errors = []
    with sync_playwright() as driver:
        b = driver.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
        p = b.new_page(viewport={'width': 1080, 'height': 820}, reduced_motion='reduce')
        p.on('pageerror', lambda e: errors.append(str(e)))
        p.route('**/*', local)
        p.goto(BASE)
        p.wait_for_load_state('load')
        for width in (1080, 320):
            p.set_viewport_size({'width': width, 'height': 790})
            count, issues = p.evaluate(CHECK, [actions, width, width == 1080])
            print(width, count, 'modules', len(issues), 'issues', flush=True)
            errors.extend(issues)
        # The model must be usable by keyboard and by a captured pointer.
        p.set_viewport_size({'width': 1080, 'height': 830})
        p.evaluate("handlers.hands('C15-2')")
        model = p.locator('.hc-rot')
        model.focus()
        state = "db.hands['C15-2'].data.az"
        a = p.evaluate(state + '??327')
        model.press('ArrowRight')
        assert p.evaluate(state) == (a + 15) % 360
        point = model.bounding_box()
        x, y = point['x'] + 46, point['y'] + 94
        p.mouse.move(x, y)
        p.mouse.down()
        p.mouse.move(x + 80, y + 5, steps=3)
        p.mouse.up()
        assert p.evaluate(state) == (a + 75) % 360
        # Confirm reload restores the visual and the current exercise.
        p.reload()
        assert p.evaluate(state) == (a + 75) % 360
        assert p.evaluate('validHands(db.hands)')
        assert p.evaluate("Object.keys(modelDecisions).filter(k=>k[0]==='C').length") == len(actions)
        b.close()
    if errors:
        raise AssertionError(errors[:18])


if __name__ == '__main__':
    main()
