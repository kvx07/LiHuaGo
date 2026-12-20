"""Exercise the physics manipulatives with Chromium and local assets.

Run python3 tools/hands_physics.py from the repository root. Set
LIHUAGO_RELEASE=1 to test the bundled site instead of the dev entry.
"""
from exercise_all import BASE, local, sync_playwright

# Choice indices and slider positions in display order. Commas separate
# controls on the same diagram. Each space-separated group is one step.
CASES = """
P01-1 36
P01-2 2 -4 1 0
P02-1 1,3
P02-2 4
P02-3 4
P03-1 15
P03-2 1 2 3,10,7 30,40 0
P03-3 12
P04-1 8
P04-2 6
P04-3 6,4 12 0
P04-4 1,3
P05-1 -3
P05-2 12
P05-3 6,0
P06-1 12
P06-2 5
P07-1 0,3
P07-2 1
P08-1 12
P08-2 8
P08-3 20
P08-4 3
P09-1 4
P09-2 6
P09-3 3
P10-1 4
P10-2 4 1
P10-3 8
P11-1 4
P11-2 2
P11-3 1 1
P12-1 2
P12-2 4
P12-3 12,4
P13-1 3
P13-2 4
P14-1 6
P14-2 2,4
P14-3 2
P15-1 10
P15-2 1
P16-1 4
P16-2 1,5
P16-3 12
P17-1 9 9
P17-2 2,12
P18-1 3
P18-2 1 10,7 6,11 6 2
P18-3 5
P19-1 1 3
P19-2 4
P19-3 -1
P20-1 4
P20-2 5
P21-1 4
P21-2 9
P22-1 10
P22-2 4
P23-1 20
P23-2 10,8
P24-1 3
P24-2 10 1
P24-3 6
P25-1 -5
P25-2 6
P26-1 3,1
P26-2 7
P26-3 4
P27-1 8
P27-2 1,0 0
P28-1 8
P29-1 7
P30-1 8
P31-1 2 4
P31-2 8 4
P31-3 5
P32-1 7
P32-2 3,3
P33-1 2 1
P33-2 -1,8
"""

CHECK = r"""([id, expected])=>{
  const test=(ok,...args)=>{if(!ok)throw Error([id,phase,...args].join(' / '))}
  const one=sel=>document.querySelector('#handsLab '+sel)
  const press=act=>{
    const b=one('[data-act="hPhysics:'+act+'"]')
    test(b&&!b.disabled&&b.getClientRects().length,'missing button',act)
    b.click()
  }
  const verify=()=>{
    const m=document.querySelector('#modal'), box=one('.hp')
    test(m.open && box && m.scrollWidth<=m.clientWidth+1 && box.scrollWidth<=box.clientWidth+1,'width')
    test(!box.querySelector('.katex-error,.math-error')&&!/undefined|Infinity|NaN/.test(box.innerHTML),'render')
    test(validHands(db.hands),'state rejected')
    for(const b of box.querySelectorAll('button')){
      const r=b.getBoundingClientRect()
      test(r.height>=35&&r.left>=0&&r.right<=innerWidth+.5&&b.scrollWidth<=b.clientWidth+2,'button',b.dataset.act)
    }
    const svg=one('svg'),frame=svg.getBoundingClientRect(),labels=[]
    test(svg.getAttribute('aria-label'),'missing description')
    for(const t of svg.querySelectorAll('text')){
      const q=t.getBoundingClientRect()
      test(q.top>=frame.top-1&&q.bottom<=frame.bottom+1&&q.left>=frame.left-1&&q.right<=frame.right+1,'clipped',t.textContent)
      for(const [p,name] of labels){
        const dx=Math.min(q.right,p.right)-Math.max(q.left,p.left)
        const dy=Math.min(q.bottom,p.bottom)-Math.max(q.top,p.top)
        test(dx<1||dy<2,'overlap',t.textContent,name,dx,dy)
      }
      labels.push([q,t.textContent])
    }
  }
  let phase='entry'
  const start=Number(db.hands[id]?.last?.count||0)
  handlers.hands(id)
  for(let i=0;i<expected.length;i++){
    phase='step '+i
    const vals=expected[i],pick=!!one('.hp-option')
    verify()
    test(!one('.hp-result'),'stale feedback')
    if(pick)press('pick:'+((vals[0]+1)%3))
    else test(one('input[type=range]'),'no input')
    press('check')
    test(db.hands[id].last.ok===false&&db.hands[id].last.finished===false&&one('.hp-bad')?.textContent.length>8,'invalid miss')
    verify()
    if(one('[data-act="hPhysics:hint"]')){
      press('hint')
      test(one('.hp-guide')?.textContent.length>8,'missing first hint')
      if(one('[data-act="hPhysics:hint"]')){
        press('hint')
        test(one('.hp-guide').children.length===2,'second hint missing')
      }
    }
    if(pick)press('pick:'+vals[0])
    else vals.forEach((n,j)=>{
      const slider=one('#hp-v'+j)
      test(slider&&n>=+slider.min&&n<=+slider.max,'control range',j,n)
      slider.value=n
      slider.dispatchEvent(new Event('input',{bubbles:true}))
      test(+slider.value===n&&slider.getAttribute('aria-valuetext'),'input update')
    })
    verify()
    press('check')
    const last=db.hands[id].last
    test(last.finished===(i===expected.length-1),'premature/missing completion',i,last.finished)
    test(last.ok&&last.count===start+2*(i+1)&&one('.hp-good')?.textContent.length>8,'not solved',last.step)
    verify()
    if(i<expected.length-1)press('next')
  }
  test(one('[data-act="hPhysics:reset"]'),'missing retry')
  one('[data-act="close"]').click()
  test(!document.querySelector('#modal').open,'close failed')
}"""


def drag(page, index, x, y):
    """Drag a diagram handle to a position in SVG coordinates."""
    root = page.locator('.hp-view svg')
    node = root.locator(f'[data-hpd="{index}"]')
    node.scroll_into_view_if_needed()
    pos = node.bounding_box()
    sx, sy = root.evaluate("""(svg,[x,y])=>{
      const p=new DOMPoint(x,y).matrixTransform(svg.getScreenCTM())
      return [p.x,p.y]
    }""", [x, y])
    page.mouse.move(pos['x'] + pos['width']/2, pos['y'] + pos['height']/2)
    page.mouse.down()
    page.mouse.move(sx, sy, steps=6)
    page.mouse.up()


def touch_drag(page, index, x, y):
    """Drag over a touch surface, including vertical moves that compete with scroll."""
    root = page.locator('.hp-view svg')
    node = root.locator(f'[data-hpd="{index}"]')
    node.scroll_into_view_if_needed()
    pos = node.bounding_box()
    tx, ty = root.evaluate("""(svg,[x,y])=>{
      const p=new DOMPoint(x,y).matrixTransform(svg.getScreenCTM())
      return [p.x,p.y]
    }""", [x, y])
    sx, sy = pos['x'] + pos['width']/2, pos['y'] + pos['height']/2
    cdp = page.context.new_cdp_session(page)
    def send(kind, points):
        cdp.send('Input.dispatchTouchEvent', {'type': kind, 'touchPoints': points})
    send('touchStart', [{'x': sx, 'y': sy}])
    for i in range(1, 7):
        send('touchMove', [{'x': sx + i*(tx-sx)/6, 'y': sy + i*(ty-sy)/6}])
    send('touchEnd', [])
    cdp.detach()


def direct(page):
    """Keyboard, pointer capture, prediction repair and reload persistence."""
    def press(act):
        page.locator(f'#handsLab [data-act="hPhysics:{act}"]').click()

    def values():
        return page.locator('.hp-dial input').evaluate_all('(nodes)=>nodes.map(x=>+x.value)')

    def open_lab(code):
        page.evaluate('id=>handlers.hands(id)', code)

    open_lab('P01-2')
    press('pick:0')
    press('check')
    assert page.evaluate("db.hands['P01-2'].last.step.includes('混淆速度方向与加速度方向')")
    press('next')
    page.locator('#hp-v0').press('ArrowLeft')
    assert values() == [1]
    touch_drag(page, 0, 168, 96)
    assert values() == [-4], values()
    page.reload()
    open_lab('P01-2')
    assert values() == [-4], values()
    press('check')
    press('next')
    press('pick:1')
    press('check')
    press('next')
    press('pick:0')
    press('check')
    assert page.evaluate("db.hands['P01-2'].last.finished===true")
    press('reset')
    page.keyboard.press('Escape')
    open_lab('P03-2')
    for n in [1, 2]:
        press(f'pick:{n}')
        press('check')
        press('next')
    press('flip')
    assert page.locator('.hp-view svg rect').count() > 100
    press('flip')
    drag(page, 0, 180, 157)
    drag(page, 1, 216, 34)
    drag(page, 2, 144, 55)
    assert values() == [3, 10, 7]
    press('check')
    press('next')
    drag(page, 0, 216, 109)
    touch_drag(page, 1, 144, 130)
    assert values() == [30, 40], values()
    press('check')
    press('next')
    press('pick:0')
    press('check')
    press('reset')
    page.keyboard.press('Escape')
    open_lab('P18-2')
    press('pick:1')
    press('check')
    press('next')
    drag(page, 0, 136, 78)
    drag(page, 1, 199, 69)
    assert values() == [10, 7]
    press('check')
    press('next')
    touch_drag(page, 0, 163, 42)
    assert values() == [6, 11], values()
    press('check')
    press('next')
    drag(page, 0, 232, 138)
    assert values() == [6]
    press('check')
    press('next')
    press('pick:2')
    press('check')
    press('reset')
    page.keyboard.press('Escape')
    assert page.evaluate('validHands(db.hands)')


def main():
    tests = {}
    for line in CASES.strip().splitlines():
        code, *steps = line.split()
        tests[code] = [[int(v) for v in step.split(',')] for step in steps]
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
        page = browser.new_page(viewport={'width': 320, 'height': 770}, reduced_motion='reduce',
                                color_scheme='dark', has_touch=True)
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.route('**/*', local)
        page.goto(BASE)
        codes = page.evaluate("skills.filter(s=>s.sub==='P'&&!s.custom&&handsModule(s)).map(s=>s.id)")
        assert set(codes) == set(tests) and len(codes) == 81
        direct(page)
        for code, steps in tests.items():
            page.evaluate(CHECK, [code, steps])
        page.reload()
        assert page.evaluate('validHands(db.hands) && Object.keys(db.hands).length===81')
        page.set_viewport_size({'width': 1100, 'height': 800})
        page.emulate_media(color_scheme='light')
        for code in tests:
            assert page.evaluate("""id=>{
              handlers.hands(id)
              const box=document.querySelector('#handsLab')
              const ok=box.querySelector('.hp-good')&&box.scrollWidth<=box.clientWidth+1
              closePop()
              return !!ok
            }""", code), code
        assert not errors, errors
        browser.close()
        print(f'{len(tests)} physics labs, {sum(map(len, tests.values()))} tasks checked at 320 px, restored at 1100 px')


if __name__ == '__main__':
    main()
