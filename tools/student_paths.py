"""Exercise six topics with three distinct histories, then advance the browser clock.

These are browser scenarios, not evidence of learning gains. Numbers in this
file are derived independently from the question statements. The written
response follows the site's student self-assessment protocol.
"""
from datetime import datetime, timedelta, timezone
import os
from playwright.sync_api import sync_playwright
from exercise_all import BASE, local

DAY = datetime(2026, 9, 1, 5, tzinfo=timezone.utc)
# topic, correct description in base prompt, placement calculation,
# separately derived transfer response, search phrase
PILOTS = [
    ('P04-3','为零','1.83 s','a=−2 m/s²，25−64=−4L，故 L=9.75 m。箱子出带时仍比带快，调到 3 m/s 后仍全程减速，出口仍是 5 m/s。','传送带'),
    ('P05-2','同时落地，甲落地速率更大','300 cm/s','8 m/s','平抛'),
    ('P18-2','向下，速率不变','0.24 m','62.8 ns','有界磁场'),
    ('C06-2','由锌片沿导线流向铜片','9600 mg','由石墨室向锌室','原电池'),
    ('C10-2',r'$c(\ce{CO2})$','2','1500 mmol','三段式'),
    ('C18-5','乙酸和乙胺','2 mol','CH3CH2COOCH(CH3)2','有机推断'),
]

SCRIPT=r"""([path,topics])=>{
    const one=s=>document.querySelector(s)
    const need=(ok,m)=>{if(!ok)throw Error(path+' '+location.hash+' '+m)}
    const tap=sel=>{let b=one(sel);need(b && !b.disabled && b.getClientRects().length,'not accessible '+sel);b.click()}
    const act=k=>tap('[data-act="'+k+'"]')
    const goal=k=>tap('[data-quest="'+k+'"]')
    const answer=(q,reply,bad=false)=>{
      if(q.type==='pick'){
        const idx=q.ans.findIndex(t=>t.includes(reply)&&(!q.key.endsWith('C06-2_4')||t.includes('0.080')))
        need(idx>=0,'choice '+reply)
        goal('pick'+flowRow().order.indexOf(bad?(idx+1)%q.ans.length:idx))
      }else{
        const f=$('questField')
        f.value=reply
        f.dispatchEvent(new Event('input',{bubbles:true}))
      }
      goal('answer')
      if(q.type==='written'){
        need(flowRow().result==='grading'&&!stat(q).attempts,'writing graded before self check')
        const labels=[...document.querySelectorAll('.quest-rubric label')]
        need(labels.length===3 && labels.some(x=>x.textContent.includes('9.75')),'rubric')
        labels.forEach(el=>el.querySelector('input').click())
        goal('assess')
      }
      need(stat(q).correct!==bad,'answer mismatch '+q.key+' '+reply)
    }
    if(!path.endsWith('week')){ jump('home',true);db=initial();save() }
    for(const [id,meaning,value,transfer,search] of topics) {
      const s=bySkill[id], base=s.qs[0], alt=s.qs[2]
      db.subject=s.sub
      db.scope[s.sub]='only-'+s.code
      const before=db.history.length
      if(path.endsWith('week')){
        jump('lesson/'+id,true)
        act('ability:'+id)
        need(canTarget(s,s.transfer)&&due(s.transfer),'delayed item')
        tap('#modal .ability-rows [data-act="retry:'+s.transfer.key+'"]')
        need(flowRow().value==null&&!flowRow().help&&!flowRow().hints,'scaffold remained')
        answer(s.transfer,transfer)
        need(won(s.transfer)&&stat(s.transfer).spaced && db.history.length===before+1,'delay accounting')
        continue
      }
      if(path==='intro'){
        jump('lesson/'+id,true)
        act('reasonStart:'+id)
        act('priorMethod:'+id)
        need($('modal').querySelector('.prior-card'),'prerequisite')
        closePop()
        act('reasonStep:'+id+':1')
        act('reasonStep:'+id+':1')
        need(!$('afterProof').hidden,'full derivation')
        tap('.teachingfig .hand-button')
        need($('handsLab').querySelector('svg[role=img],.hc-chain .hc-slot'),'no task')
        closePop()
        need(before===db.history.length,'inherited pass')
        jump(tripRoute(s,6,0),true)
        goal('hint')
        goal('hint')
        need(flowRow().hints===2,'hints')
        answer(base,meaning)
        need(!won(base)&&stat(base).help,'assisted pass')
        goal('retry')
        need(!flowRow().hints&&!flowRow().value&&!flowRow().help,'assistance not withdrawn')
        answer(base,meaning)
        need(won(base) && db.history.length===before+2,'retry')
      }else if(path==='repair'){
        jump(tripRoute(s,6,0),true)
        answer(base,meaning,true)
        const feedback=one('.quest-feedback')?.innerText
        need(feedback&&feedback.length>10&&evidenceFor(s).mistakes.includes(base),'missing explanation')
        goal('adjust')
        answer(base,meaning)
        need(!won(base)&&stat(base).help,'assisted correction')
        goal('retry')
        answer(base,meaning)
        need(won(base)&&stat(base).corrected&&!evidenceFor(s).mistakes.length,'did not repair')
        jump(tripRoute(s,6,2),true)
        answer(alt,value)
        need(won(alt),'variant')
      }else{
        jump('course',true)
        const box=$('search')
        box.value=search
        box.dispatchEvent(new Event('input',{bubbles:true}))
        need(one('#units [data-act="learn:'+id+'"]'),'search')
        jump('lesson/'+id,true)
        act('checkStart:'+id)
        answer(base,meaning)
        act('checkNext:'+id+':2')
        answer(alt,value)
        need(placementStatus(s).passed&&tripNext(s)===7&&!complete(s),'shortcut bypass')
        need(db.history.length===before+2,'double count')
        jump(tripRoute(s,7),true)
        const it=tripSaved(s).paper.key
        tap('.quest-origin button')
        need(route==='item'&&readingOriginal.key===it && $('methodCard').hidden,'wrong source or disclosure')
        tap('.study-return button')
        need(route==='quest'&&!flowRow().help,'reading stem counted as help')
      }
      need(!canTarget(s,s.transfer)&&!due(s.transfer),'early reveal')
      need(document.documentElement.scrollWidth<=innerWidth+1,'page overflowing')
      need(validVoyages(db)&&validInsights(db.insights)&&!islandMath.errors.length,'state')
    }
    save()
}"""

def verify(b):
    for path,width in [('intro',320),('repair',390),('skip',1180)]:
        p=b.new_page(viewport={'width':width,'height':844},reduced_motion='reduce')
        errors=[]
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.route('**/*',lambda r:local(r) if r.request.url.startswith(BASE) else r.abort())
        p.set_default_navigation_timeout(90000)
        p.clock.set_fixed_time(DAY)
        p.goto(BASE)
        p.evaluate(SCRIPT,[path,PILOTS])
        p.clock.set_fixed_time(DAY+timedelta(days=6))
        p.reload()
        assert p.evaluate('ids=>ids.every(([id])=>!canTarget(bySkill[id],bySkill[id].transfer))',PILOTS)
        p.clock.set_fixed_time(DAY+timedelta(days=7))
        p.evaluate(SCRIPT,[path+'-week',PILOTS])
        p.reload()
        assert p.evaluate('ids=>ids.every(([id])=>stat(bySkill[id].transfer).spaced)',PILOTS)
        assert not errors,errors[:3]
        print('PASS',path,width,'px, 6 topics on day zero, day six and day seven',flush=True)
        p.close()

if __name__=='__main__':
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),headless=True)
        try: verify(b)
        finally: b.close()
