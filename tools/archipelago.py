"""Operate the chapter and harbour maps in an isolated browser.

The board itself never creates attempts, changes a selected range or awards
credit. Check real pointer coordinates as well as keyboard and saved routes.
"""
import os
import sys
from playwright.sync_api import sync_playwright
from exercise_all import BASE, local

SETUP = r"""() => {
 const q=sel=>document.querySelector(sel)
 const all=sel=>Array.from(document.querySelectorAll(sel))
 const need=(ok,msg)=>{if(!ok)throw Error([innerWidth,location.hash,msg].join(' '))}
 const el=id=>q('#portSites button[data-site="'+id+'"]')
 const chosen=()=>q('#portSites [aria-pressed="true"]')?.dataset.site
 const tap=button=>{need(button,'button missing');button.click()}
 const idList=Object.keys(islandChart.stops)
 const codes=Object.keys(islandChart.regions)
 const original=skills.filter(s=>!s.custom)
 need(idList.length===161 && codes.length===59 && original.length===161,'counts')
 need(new Set(codes.map(code=>islandChart.regions[code].terrain)).size===9,'landscapes')
 for(const {id,code,sub,qs} of original){
    const stop=islandChart.stops[id],site=islandMissions[id]
    need(stop&&islandChart.regions[code].keys.includes(id),'missing location '+id)
    need(portMachines.devices[stop.device]&&site?.intro&&site.brief&&islandCrew[tripNPC(bySkill[id])],'art or crew '+id)
    for(const n of [1,3,4,5])need(site[tripKeys[n]]?.steps?.length,'missing step '+id+' '+n)
    need(qs.length===4&&site.operate&&Object.keys(examLinks[id]).length>=2,'training '+id)
 }
 const hit=(x,y)=>document.elementFromPoint(x,y)?.closest('[data-site]')?.dataset.site
 function state(){
    return JSON.stringify([db.scope,db.voyages,db.answers,db.originals,db.history])
 }
 function layout(ids){
    const scene=q('.port-scene').getBoundingClientRect()
    const group=all('#portSites [data-site]')
    need(group.length===ids.length,'destinations')
    need(document.documentElement.scrollWidth<=innerWidth+1,'overflow')
    const boxes=[]
    for(const id of ids){
      const button=el(id),box=button.getBoundingClientRect(),tag=button.firstElementChild.getBoundingClientRect()
      need(box.width>=43.95&&box.height>=43.95,'target size '+id+' '+[box.width,box.height])
      need(tag.left>=scene.left-.5&&tag.right<=scene.right+.5&&tag.bottom<scene.bottom-1,'clipped label '+id+' '+[scene.right,tag.right,scene.bottom,tag.bottom])
      const mid=box.left+box.width/2
      const under=hit(mid,tag.top+tag.height/2)
      need(under===id,'covered '+id+' by '+under)
      if(q('.island-region')){
        const centre=hit(mid,box.top-scene.width*(innerWidth<=640?.11:.058))
        need(centre===id,'device target '+id+' by '+centre)
      }
      for(const other of boxes){
        const dx=Math.min(other.right,box.right)-Math.max(other.left,box.left)
        const dy=Math.min(other.bottom,box.bottom)-Math.max(other.top,box.top)
        need(dx<.5||dy<.5,'overlap '+id+' '+[dx,dy])
      }
      boxes.push(box)
    }
    for(const ctrl of all('.port-title button,.port-scene .motion-switch')){
       const r=ctrl.getBoundingClientRect()
       if(!r.width)continue
       need(r.left>=scene.left-1&&r.right<=scene.right+1,'title clipped')
       need(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('button')===ctrl,'title hit')
    }
 }
 function check(id){
    const s=bySkill[id]
    need(chosen()===id&&el(id).tabIndex===0,'active')
    need(all('#portSites [tabindex="0"]').length===1,'keyboard tabs')
    const card=q('#portBrief')
    need(card.innerText.includes(islandMissions[id].title)&&card.querySelector('h2').textContent===s.name,'brief '+id)
    need(!/undefined|null|\[object/.test(card.innerText),'bad summary '+id)
    need(card.querySelector('button.primary').dataset.act==='go:'+tripEntry(s),'mode '+id)
    need(!islandMath.errors.length,'formula '+id)
 }
 function chapter(code,method){
    const {keys}=islandChart.regions[code],start=keys[0]
    const old=state()
    jump('world/'+code[0]+'/'+start,true)
    layout(keys)
    const canvas=q('#dockView')
    for(const [i,id] of keys.entries()){
      if(method==='key'){
        const k=i?'ArrowRight':'Home'
        el(chosen()).dispatchEvent(new KeyboardEvent('keydown',{bubbles:true,key:k}))
        need(el(id)===document.activeElement,'focus '+id)
      }else tap(el(id))
      check(id)
      need(location.hash.endsWith('/'+id),'url '+id)
      if(i>0&&!islandMotion.enabled()){
       const [x,y]=islandOverlook.layout(canvas.width,canvas.height,keys.length,(code.charCodeAt(0)*131+Number(code.slice(1))*53)*7+11)[i]
       need(canvas.getContext('2d').getImageData(x,y,1,1).data[3]===255,'unpainted')
      }
    }
    need(old===state(),'map wrote progress')
 }
 function scopes(sub){
   const save=db.scope[sub]
   const allScopes=['first','comp','main',...mainChapters(sub).flatMap(ch=>[ch.code,'only-'+ch.code])]
   for(const scope of allScopes){
     db.scope[sub]=scope
     jump('world/'+sub,true)
     const id=chosen(),plan=lessonPlan()
     need(id===plan[0].s.id&&scopeContains(bySkill[id].code),'plan '+scope+' '+id)
     for(const button of all('.atlas-side')){
       const k=button.dataset.act.split('/').pop()
       need(scopeContains(bySkill[k].code),'switch crossed range '+scope)
     }
     need(all('.port-course').every(a=>scopeContains(bySkill[a.dataset.act.split('/')[1]].code)),'itinerary')
     if(scope.startsWith('only-'))need(!q('.atlas-side'),'only chapter')
   }
   if(save===undefined)delete db.scope[sub];else db.scope[sub]=save
   return allScopes.length
 }
 window.chartAudit={need,el,chosen,state,layout,check,chapter,scopes}
 return codes
}"""

def test(page, widths):
    js=page.evaluate
    codes=js(SETUP)
    for i,w in enumerate(widths):
        page.set_viewport_size({'width':w,'height':1200})
        for j in range(0,len(codes),12):
            js("([codes,k])=>codes.forEach(code=>chartAudit.chapter(code,k))",[codes[j:j+12],'key' if i%2 else 'pointer'])
        js("()=>{jump('world/C/port',true);chartAudit.layout(islandPanorama.keys)}")
        print('PASS',w,'px, 59 chapter maps, 161 sites and free harbour',flush=True)
    print('PASS',js("chartAudit.scopes('P')+chartAudit.scopes('C')"),'study ranges',flush=True)
    for sub,entry,key,place in [('P','P33-2','传送带','P04-3'),('C','C26-2','灯塔电源室','C06-2')]:
        page.set_viewport_size({'width':320,'height':790})
        js("r=>jump(r,true)",'world/'+sub+'/'+entry)
        before=js('chartAudit.state()')
        page.locator('.atlas-open').click()
        page.select_option('#atlasFilter',value='all')
        assert page.locator('.atlas-row').count()==(33 if sub=='P' else 26)
        page.fill('#atlasFind',key)
        assert js("!$('modal').querySelector('.math-error') && $('modal').scrollWidth<=$('modal').clientWidth+1")
        page.locator('.atlas-row[data-act="go:world/'+sub+'/'+place+'"]').click()
        assert js('chartAudit.chosen()')==place
        assert js('chartAudit.state()')==before
        for mode in ['focus','sprint','explore']:
            page.locator('#app [data-act="tripMode:'+mode+'"]').click()
            js('id=>chartAudit.check(id)',place)
            assert js('chartAudit.state()')==before
        button=page.locator('#portSites [aria-pressed=true]')
        button.press('End')
        goal=js('chartAudit.chosen()')
        page.reload(timeout=90000)
        js(SETUP)
        assert js('chartAudit.chosen()')==goal
        button.press('Enter')
        assert js("route==='quest' && args[0]") == goal
        page.locator('#mast .trip-back').click()
        assert js('chartAudit.chosen()')==goal
    print('PASS atlas search, preview, three modes, shared progress, direct links, keyboard and return',flush=True)

def run(browser, url=BASE):
    errors=[]
    page=browser.new_page(viewport={'width':320,'height':1200},reduced_motion='reduce')
    if url==BASE:page.route(BASE+'**',local)
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(url,timeout=90000)
    test(page,[320,349,375,461,540,640,641,768,1024,1366])
    assert not errors,errors[:6]
    page.close()

if __name__=='__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
        try:run(browser,sys.argv[1] if len(sys.argv)>1 else BASE)
        finally:browser.close()
