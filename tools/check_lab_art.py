"""Check all 39 rendered apparatus views. Explore individual controls, corners and completed setups."""
import os
import sys
from playwright.sync_api import sync_playwright
from exercise_all import BASE,local
from study import CHEMISTRY

CHECKS=r"""([first,last,steps])=>{
 const found=new Map()
 let count=0
 for(let i=first;i<=last;i++){
   jump('lab/experiment/'+i)
   const el=$('practical')
   const controls=()=>Array.from(el.querySelectorAll('[data-ph-key],[data-cp]'))
   const read=o=>o.type==='checkbox'?o.checked:+o.value
   const options=o=>o.type==='checkbox'?[false,true]:o.type==='range'?
       Array.from({length:1+Math.round((+o.max-o.min)/o.step)},(_,i)=>+(+o.min+i*o.step).toFixed(6)):
       Array.from(o.options,k=>+k.value)
   function check(){
     count++
     const fail=what=>{
       const key=i+' '+what
       if(!found.has(key))found.set(key,controls().map(read))
     }
     if(document.documentElement.scrollWidth>innerWidth+1)fail('page')
     for(const s of el.querySelectorAll('.cp-figure svg,.ph-figure svg')){
       if(!s.getAttribute('aria-label')||/NaN|Infinity|undefined| (?:height|width|r)="-\d/.test(s.outerHTML))fail('invalid picture')
       if(!s.hasAttribute('data-pxf'))fail('picture not pixel-styled')
       {
         if(!s.hasAttribute('data-ink'))fail('missing original artwork')
         if(!s.closest('.ph-plot')&&s.dataset.bench!==String(i))fail('wrong apparatus')
         const b=s.getBBox(),v=s.viewBox.baseVal
         if(b.x<v.x-.5||b.y<v.y-.5||b.x+b.width>v.x+v.width+.5||b.y+b.height>v.y+v.height+.5)fail('cropped shape '+[b.x,b.y,b.width,b.height].map(t=>t.toFixed(1)).join(','))
       }
       const frame=s.getBoundingClientRect()
       const labels=Array.from(s.querySelectorAll('text'),t=>[t.textContent,t.getBoundingClientRect()])
       const tolerance=frame.width/s.viewBox.baseVal.width
       for(const [j,[text,a]] of labels.entries()){
         const outside=Math.max(frame.left-a.left,a.right-frame.right,frame.top-a.top,a.bottom-frame.bottom)/tolerance
         if(outside>1.1)fail('cropped '+text.replace(/[0-9.]+/g,'#'))
         for(const [text2,b] of labels.slice(j+1)){
           const w=Math.min(a.right,b.right)-Math.max(a.left,b.left)
           const h=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)
           if(w>tolerance*1.1&&h>.25*Math.min(a.height,b.height))fail('overlap '+text+' / '+text2)
         }
       }
     }
   }
   function adjust(o,v){
      if(o.disabled||read(o)===v)return
      if(o.type==='checkbox')o.checked=v
      else o.value=v
      o.dispatchEvent(new Event(o.type==='range'?'input':'change',{bubbles:true}))
   }
   check()
   const inputs=controls()
   const defaults=inputs.map(read),choices=inputs.map(options)
   for(const [j,o] of inputs.entries()){
     for(const v of choices[j]){
       adjust(o,v)
       check()
     }
     adjust(o,defaults[j])
   }
   const mixed=choices.map(opts=>[opts[0],opts.at(-1)])
   if(i===2)mixed.splice(0,3,...choices.slice(0,3))
   if(i===19)mixed.splice(0,4,...choices)
   if(i===26){
     const cases=choices[0].flatMap(c=>choices[1].flatMap(t=>choices[2].map(cat=>[c,t,cat])))
     const configure=values=>inputs.forEach((o,i)=>adjust(o,values[i]))
     for(const reference of cases){
       configure(reference)
       el.querySelector('[data-op=record]').click()
       for(const current of cases){configure(current);check()}
     }
   }
   function corners(j){
     if(j===inputs.length){check();return}
     for(const v of mixed[j]){adjust(inputs[j],v);corners(j+1)}
   }
   corners(0)
   if(i>=21){
     el.querySelector('[data-op=reset]').click()
     for(const task of steps[i-21].split(' ')){
       const [key,v]=task.split('=')
       if(v==null)el.querySelector('[data-op="'+key+'"]').click()
       else{
          const o=el.querySelector('[data-cp="'+key+'"]')
          adjust(o,o.type==='checkbox'?v==='true':+v)
       }
       check()
     }
   }
 }
 return [count,[...found]]
}"""

def run(browser,url):
    pg=browser.new_page(viewport={'width':360,'height':770},reduced_motion='reduce')
    errors=[]
    pg.on('pageerror',lambda e:errors.append(str(e)))
    pg.on('response',lambda r:errors.append(str(r.status)+' '+r.url) if r.status>=400 else None)
    if url==BASE:
        pg.route(BASE+'**',local)
    pg.goto(url,timeout=90000)
    hits=[]
    cases=0
    for i in range(0,39,3):
        n,f=pg.evaluate(CHECKS,[i,i+2,CHEMISTRY])
        hits.extend(f)
        cases+=n
        print(i,'—',i+2,n,'states',f[:8],flush=True)
    pg.close()
    assert not errors,errors[:10]
    assert not hits,hits[:18]
    print('PASS',cases,'apparatus and chart layouts.')

if __name__=='__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
        try:
            run(browser,sys.argv[1] if len(sys.argv)>1 else BASE)
        finally:
            browser.close()
