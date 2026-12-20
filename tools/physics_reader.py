"""Exercise the public physics student layer without checking in any papers.

Use --archive /path/to/试卷 for a gaokao-physics-archive checkout at the
documented revision. --tex points to an optional flat year+region.tex cache.
Without these options run a handful of online spot checks after explicit clicks.
"""
from pathlib import Path
from urllib.parse import urlsplit,unquote
from playwright.sync_api import sync_playwright
import argparse
import os
import time
import json
from exercise_all import BASE,local
ARCHIVE='https://raw.githubusercontent.com/YLXDXX/gaokao-physics-archive/212a753852ebf4ea02a70f8b2f1d6c7c6d511197/'

def redirect(route,options):
    req=route.request
    assert 'referer' not in req.headers and 'cookie' not in req.headers
    rel=unquote(urlsplit(req.url).path).split('试卷/')[1]
    file=(options.archive/rel).resolve()
    assert file.is_relative_to(options.archive.resolve())
    if options.tex and file.suffix=='.tex':
        file=options.tex/(''.join(rel.split('/')[:2])+'.tex')
    if file.exists():route.fulfill(path=file,headers={'access-control-allow-origin':'*'})
    else:route.fulfill(status=404,body='Missing',headers={'access-control-allow-origin':'*'})

# One paper at a time uses the same worker as a timed answer sheet.
ALL=r"""
async list=>{
 const wait=async area=>{
   if(area.getAttribute('aria-busy')==='false')return
   await new Promise(done=>{
      const mo=new MutationObserver(()=>{
        if(area.getAttribute('aria-busy')!=='false')return
        mo.disconnect()
        done()
      })
      mo.observe(area,{attributes:true,attributeFilter:['aria-busy']})
   })
 }
 const issues=[],seen={items:0,figures:0,tables:0,options:0}
 const test=(ok,key,msg)=>{if(!ok)issues.push(key+' '+msg)}
 const canvas = document.createElement('canvas')
 canvas.width=150;canvas.height=100
 const ctx=canvas.getContext('2d',{willReadFrequently:true})
 for(const key of list){
   const item=pastItems[key]
   readingOriginal={...readingOriginal,key,item,online:true}
   setupPaperReader(item)
   const area=$('examImages')
   await wait(area)
   const failed=area.querySelectorAll('.source-failed')
   test(!failed.length,key,failed.length+' read error(s)')
   test(area.querySelector('.source-paper'),key,'no content')
   test(!area.querySelector('.math-error,.katex-error')&&!/\\[a-zA-Z]+answer|%%|_an\d*\.|undefined|\\includesvg/.test(islandMath.source(area)),key,'source leak')
   test(area.scrollWidth<=area.clientWidth+1,key,'overflow '+(area.scrollWidth-area.clientWidth))
   for(const img of area.querySelectorAll('img')){
       if(img.closest('[aria-hidden=true]'))continue
       seen.figures++
       test(img.naturalWidth>0&&img.naturalHeight>0&&img.clientWidth>0&&img.clientHeight>0,key,img.alt+' missing')
       ctx.fillStyle='white';ctx.fillRect(0,0,150,100)
       ctx.drawImage(img,0,0,150,100)
       const rgba=ctx.getImageData(0,0,150,100).data
       let low=255,high=0
       for(let i=0;i<rgba.length;i+=4){low=Math.min(low,rgba[i]);high=Math.max(high,rgba[i])}
       test(high-low>20,key,img.alt+' blank')
   }
   seen.items++
   seen.tables+=area.querySelectorAll('table').length
   seen.options+=area.querySelectorAll('.source-option').length
 }
 return {issues,seen}
}
"""
def exercise_all(pg,options):
    assert options.archive, 'Run the full test against a local source checkout'
    pg.set_viewport_size({'width':options.width,'height':800})
    pg.evaluate("jump('item/P/P2024-山东-3')")
    keys=pg.evaluate("Object.values(pastItems).filter(it=>it.p.sub==='P').map(it=>it.key).sort()")
    assert len(keys)==1538
    keys=keys[options.offset::options.stride]
    issues=[]
    stats={}
    start=time.monotonic()
    for i in range(0,len(keys),20):
        out=pg.evaluate(ALL,keys[i:i+20])
        for k,v in out['seen'].items():stats[k]=stats.get(k,0)+v
        issues+=out['issues']
        if out['issues']:print(out['issues'][:20],flush=True)
        if i%100==0:print(round(time.monotonic()-start,2),'s',stats,flush=True)
    print('Total',stats,flush=True)
    assert not issues,len(issues)
    assert stats['items']==len(keys)
    if options.stride==1:
        assert stats['figures']==1985
        assert stats['tables']==42
    pg.evaluate("jump('home')")
    assert not pg.evaluate('islandMath.errors.length')

def spotcheck(pg,options,requests):
    js=pg.evaluate
    go=lambda k:js("k=>jump(k)",k)
    def click(sel):
        pg.locator(sel+':visible').first.click()
    def wait():
        pg.wait_for_selector('#examImages[aria-busy=false]')
        assert not pg.locator('.source-failed').count(),(pg.inner_text('#examImages')[-180:],requests[-3:])
        assert js("$('examImages').scrollWidth<=$('examImages').clientWidth+1")
        assert js("document.body.scrollWidth<=innerWidth+1 && !islandMath.errors.length")
    def bounds():
        for w,h in [(320,570),(375,800),(885,386),(1140,860)]:
            pg.set_viewport_size({'width':w,'height':h})
            assert js("""[...document.querySelectorAll('#modal button')].filter(b=>!b.closest('#readerPhoto')&&b.offsetWidth).every(b=>{
                const r=b.getBoundingClientRect()
                return r.left>=-1&&r.right<=innerWidth+1&&r.top>=-1&&r.bottom<=innerHeight+1
            })"""), (w,h)
    go('sheet/P/P2024-山东')
    js("handlers.sheetGo(2)")
    assert not requests
    click('#readHere')
    wait()
    assert len([r for r in requests if r.endswith('.tex')])==1
    assert pg.locator('.source-detail img').count()==1
    assert '光滑斜面' in pg.inner_text('#examImages')
    assert pg.locator('.source-letter').count()==4
    click('#examImages .source-letter')
    assert js("liveSheet.r.answers[2]==='A'&&$('sheetPicked').innerText.includes('A')")
    click('#growPhoto')
    bounds()
    click('#readerPhoto .source-option:nth-child(2) .source-letter')
    assert js("liveSheet.r.answers[2]==='B'&&$('sheetPicked').innerText.includes('B')")
    click('#readerPhoto .source-detail')
    bounds()
    click('#readerLarger')
    assert js("$('readerPhoto').scrollWidth>$('readerPhoto').clientWidth")
    click('.reader-pick button:nth-child(3)')
    assert js("liveSheet.r.answers[2]==='C'&&$('sheetPicked').innerText.includes('C')")
    click('.show-paper')
    assert pg.locator('#readerPhoto .source-letter[aria-pressed=true]').inner_text()=='C'
    pg.keyboard.press('Escape')
    js('handlers.sheetGo(7)')
    wait()
    assert len([r for r in requests if r.endswith('.tex')])==1
    assert pg.locator('.by-picture .source-detail').count()==4
    assert js("[...document.querySelectorAll('.source-detail img')].every(im=>im.naturalWidth)")
    js('handlers.sheetGo(3); handlers.sheetGo(4); handlers.sheetGo(0)')
    wait()
    assert '航天器' in pg.inner_text('#examImages')
    click('#cutPhoto')
    assert js('!liveSheet.archive&&!liveSheet.remote&&!liveSheet.worker')
    for key in ['2023-北京-4','2026-湖北-11','2026-湖北-4','2026-江西-11','2024-天津-9','2026-福建-13','2026-河南-10']:
        go('item/P/P'+key)
        pg.set_viewport_size({'width':320,'height':630})
        click('#readHere')
        wait()
        if '北京' in key:
            assert pg.locator('.source-strip >span:visible').count()==2
            click('.source-detail')
            assert pg.locator('#readerPhoto img').count()==1
            pg.keyboard.press('Escape')
        if key=='2026-湖北-11':
            assert pg.locator('#examImages .source-figure').count()==3
            assert pg.locator('#examImages .source-blank').count()==4
        if key=='2026-湖北-4':
            assert '坐标重绘' in pg.inner_text('#examImages')
        if '江西' in key:
            assert pg.locator('.source-symbol img').count()==1
        if '天津' in key:
            assert pg.locator('.source-paper h4').count()==2
        if '河南' in key:
            assert js("document.querySelector('.source-grid').scrollWidth>document.querySelector('.source-grid').clientWidth")
        assert not pg.locator('.source-letter').count()
        assert js("$('methodCard').hidden")
    assert all('_an' not in url for url in requests)
    if options.archive:
        go('item/P/P2024-山东-3')
        pg.route(ARCHIVE+'**',lambda r:r.fulfill(body='%% number: 3\n%% body:\n<script>throw Error()</script>',headers={'access-control-allow-origin':'*'}),times=1)
        click('#readHere')
        pg.wait_for_selector('.source-failed')
        assert not pg.locator('.source-paper').count()
        click('.source-failed button')
        wait()
        click('#cutPhoto')
        click('#readHere')
        js("jump('home')")
        assert not js('liveSheet||readingOriginal')
        pg.wait_for_timeout(240)
        assert not pg.locator('#examImages').count()

def main():
    ap=argparse.ArgumentParser()
    ap.add_argument('--url',default=BASE)
    ap.add_argument('--archive',type=Path)
    ap.add_argument('--tex',type=Path)
    ap.add_argument('--all',action='store_true')
    ap.add_argument('--width',type=int,default=320)
    ap.add_argument('--offset',type=int,default=0)
    ap.add_argument('--stride',type=int,default=1)
    options=ap.parse_args()
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
        pg=browser.new_page(viewport={'width':390,'height':820},reduced_motion='reduce')
        pg.set_default_timeout(23000)
        errors=[]
        requests=[]
        pg.on('pageerror',lambda e:errors.append(str(e)))
        pg.on('request',lambda r:requests.append(r.url) if r.url.startswith(ARCHIVE) or 'pdfjs-' in r.url else None)
        if options.url==BASE:pg.route(BASE+'**',local)
        if options.archive:pg.route(ARCHIVE+'**',lambda r:redirect(r,options))
        pg.goto(options.url,timeout=70000)
        assert not requests
        if options.all:exercise_all(pg,options)
        else:spotcheck(pg,options,requests)
        assert not errors,errors[:8]
        print('PASS physics reader',options.width,flush=True)
        browser.close()
if __name__=='__main__':main()
