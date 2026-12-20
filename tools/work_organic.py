"""Check concept diagrams, all five exercises and each reveal frame.

Use the same browser harness as tools/figure_audit.py. For a focused check:
    python3 tools/work_organic.py C16 C19-2
"""
import os
import sys

from playwright.sync_api import sync_playwright

from exercise_all import BASE, local
from figure_audit import INVENTORY, LAYOUT
from pairs import INSTALL
from read_figures import SWITCH
from worked_figures import TRIAL


TOPICS = r"""prefixes=>{
 const topics=Object.keys(bySkill).filter(k=>/^C(1[6-9]|2[0-5])-/.test(k)&&
   (!prefixes.length||prefixes.some(p=>k.startsWith(p)))&&fieldFigures[k]).sort()
 const exercises=[],frames=[]
 for(const id of topics){
   const f=fieldFigures[id],q=Object.values(questions).filter(q=>q.s.id===id)
   if(!f.note||!f.name||f.views.length<2||f.views.length>4)throw Error(id+' views')
   frames.push(id,...f.views.slice(1).map((_,i)=>'variant/'+id+'/'+(i+1)))
   if(q.length!==5||new Set(q.map(k=>k.level)).size!==5)throw Error(id+' roster')
   for(const {key} of q){
     const work=workedScenes[key]
     if(!work||work.steps.length<3)throw Error(key+' missing steps')
     for(const [name,caption] of work.steps.slice(1)){
       if(!name||!caption)throw Error(key+' missing instruction')
     }
     if(work.steps[0][1]||diagram(questions[key])!==pixelFigures.transform(work.plate(0)))
       throw Error(key+' unlock state')
     exercises.push(key)
     frames.push(key,...work.steps.slice(1).map((_,i)=>'worked/'+key+'/'+(i+1)))
   }
 }
 return {topics,exercises,frames}
}"""


def run(browser, prefixes):
    page = browser.new_page(viewport={"width": 1024, "height": 860}, reduced_motion="reduce")
    errors = []
    page.on("pageerror", lambda exc: errors.append(str(exc)))
    page.route(BASE + "**", local)
    page.goto(BASE, timeout=70000)
    page.evaluate(INSTALL)
    roster = page.evaluate(TOPICS, prefixes)
    lessons, exercises, frames = [roster[k] for k in ("topics", "exercises", "frames")]
    assert lessons and all(any(k.startswith(p) for k in lessons) for p in prefixes), lessons
    registered = set(page.evaluate(INVENTORY))
    assert set(frames) <= registered, set(frames) - registered
    for width in [270, 480]:
        for start in range(0, len(frames), 48):
            batch = frames[start:start + 48]
            result = page.evaluate(LAYOUT, [width, batch])
            assert not result["faults"], (width, result["faults"][:12])
            assert result["measure"]["scenes"] == len(batch), result["measure"]
        print("PASS", width, "px", len(frames), "labelled SVGs, layout, paint and geometry", flush=True)
    for width in [320, 375, 1160]:
        page.set_viewport_size({"width": width, "height": 850})
        concepts, worked = 0, 0
        for start in range(0, len(lessons), 4):
            concepts += page.evaluate(SWITCH, lessons[start:start + 4])
        for start in range(0, len(exercises), 5):
            batch = exercises[start:start + 5]
            worked += page.evaluate(TRIAL, {"ids": batch, "width": width})
        assert concepts + worked == len(frames), (concepts, worked)
        assert not errors, errors[:5]
        print("PASS", width, "px", len(lessons), "concepts,", len(exercises),
              "exercises, switches, locks, captions and zoom", flush=True)
    page.close()


if __name__ == "__main__":
    with sync_playwright() as worker:
        br = worker.chromium.launch(executable_path=os.getenv("CHROMIUM", "/usr/bin/chromium"))
        run(br, sys.argv[1:])
        br.close()
