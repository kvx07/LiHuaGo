"""Build a row-level teaching-art manifest from browser-facing renderers.

This tests the *original* site separately from the role-playing game. Empty
exam diagrams remain visible in the manifest, including supplementary items.
Passing here does not imply scientific or perceptual correctness.
"""
import argparse
import csv
import io
import os
from collections import Counter
from pathlib import Path
from playwright.sync_api import sync_playwright
from exercise_all import load_all_diagrams, BASE, local

TARGET = Path(__file__).resolve().parents[1] / 'data/illustration-coverage.csv'

COLLECT = r"""()=>{
  const inventory=[], failures=[], template=document.createElement('template')
  const page=(kind,id,topic,frames,claim,raw,expected,slug)=>{
    let n=0,fresh=0,components=0
    const texts=new Set()
    for(const shape of frames){
      template.innerHTML=shape||''
      const svg=template.content.querySelector('svg[role="img"]')||template.content.querySelector('svg')
      if(!svg)continue
      if(!svg.hasAttribute('aria-label')||!svg.viewBox.baseVal.width || !svg.viewBox.baseVal.height ||
        /NaN|undefined|Infinity/.test(svg.outerHTML.replace(/NaN(?=O|H[₂2])/g,'sodium N')) ||
        svg.querySelector('image,script,foreignObject')||
        !svg.querySelector('line,circle,rect,text,ellipse,path,polygon,polyline'))
        failures.push([kind,id,'invalid svg',n])
      n++
      if(svg.hasAttribute('data-ink'))fresh++
      else if(svg.querySelector('[data-material]'))components++
      texts.add(svg.innerHTML.replace(/<title>.*?<\/title>/g,''))
    }
    const full=claim&&fresh===n&&n>0
    if(claim&&!full)failures.push([kind,id,'registration/render mismatch',n,fresh])
    if(n<expected)failures.push([kind,id,'incomplete',n,expected])
    if(claim&&n>1&&texts.size===1)failures.push([kind,id,'no change between views'])
    if(['真题对读','综合题'].includes(kind)&&(texts.size!==expected||n!==expected))
      failures.push([kind,id,'图层重复或数量异常',texts.size,n,expected])
    inventory.push([kind,id,topic,full?'整图重绘':!n?'无本站题图':components?'局部图元':'原图排版',n,
        full ? Math.max(0,n-1) : 0,raw,slug])
  }
  for(const s of skills.filter(s=>!s.custom)){
    const scene=fieldFigures[s.id],stages=[teachingVisual(s)]
    for(let i=1;i<(scene?.views.length||0);i++)stages.push(fieldSvg(scene.name,scene.draw(i),scene.h))
    page('知识讲解',s.id,s.id,stages,!!scene,'',scene?2:1,'lesson/'+s.id)
  }
  for(const q of Object.values(questions)){
    if(q.s.custom)continue
    const scene=workedScenes[q.key],stages=[diagram(q)]
    for(let i=1;i<(scene?.steps.length||0);i++)stages.push(scene.plate(i))
    page('练习题',q.key,q.s.id,stages,!!scene,'',scene?2:1,'lesson/'+q.s.id)
  }
  for(const leaf of Object.values(handbook)){
    const a=guideIllustration(leaf),answers=guideSolutions[leaf.id]
    const updated=a.includes('data-ink=')
    page('知识手册',leaf.id,leaf.s.id,answers?[a,answers()]:[a],updated,'',answers?2:1,'handbook/'+leaf.id[0]+'/'+leaf.id)
  }
  for(const it of Object.values(pastItems)){
    const scene=examScenes[it.key],views=[paperDiagram(it)]
    for(let i=1;i<(scene?.steps.length||0);i++)views.push(scene.plate(i))
    const raw=studentBooklet(it)?'物理学生卷':chemistrySource(it)?'化学题源':'题源链接'
    page('真题解析',it.key,it.ids[0],views,!!scene,raw,scene?3:0,itemAct(it).slice(3))
  }
  for(let i=0;i<experimentsList.length;i++){
    jump('lab/experiment/'+i)
    const main=document.querySelector('#practical .ph-apparatus svg,#practical .cp-figure svg')
    page('实验',String(i+1).padStart(2,'0'),labTopics[i].join(' '),[main?.outerHTML],!!main?.hasAttribute('data-ink'),'',1,'lab/experiment/'+i)
  }
  for(const pair of Object.values(comparisons))for(let i=0;i<2;i++){
    const pictures=[0,1,2,3].map(stage=>pairedFigure(pair,i,stage))
    page('真题对读',pair.id+'/'+(i+1),pair.id,pictures,true,'',4,'pairs/'+pair.id[0]+'/'+pair.id)
  }
  for(const c of Object.values(caseFiles)){
    const pictures=[caseImage(c),...c.tasks.flatMap((_,i)=>[1,2,3].map(stage=>caseImage(c,i,stage)))]
    page('综合题',c.id,c.tasks.map(q=>q.s.id).join(' '),pictures,true,'',13,casePath(c).slice(3))
  }
  for(const id of Object.keys(examScenes))if(!pastItems[id])failures.push(['orphan exam figure',id])
  return {inventory,failures}
}"""

def collect(browser):
    page = browser.new_page(viewport={'width': 380, 'height': 840}, reduced_motion='reduce')
    page.route(BASE + '**', local)
    errors = []
    page.on('pageerror',lambda exc: errors.append(str(exc)))
    page.goto(BASE, timeout=90000)
    load_all_diagrams(page)
    result = page.evaluate(COLLECT)
    page.close()
    faults = errors + result['failures']
    if faults:
        raise ValueError((len(faults), faults[:24]))
    return result['inventory']

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write',action='store_true',help='write the repository inventory')
    parser.add_argument('--check',action='store_true',help='fail if repository inventory differs')
    parser.add_argument('--full',action='store_true',help='require a full redraw at every entry')
    args = parser.parse_args()
    with sync_playwright() as pw:
        br = pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),headless=True)
        rows = collect(br)
        br.close()
    buf = io.StringIO()
    writer = csv.writer(buf,lineterminator='\n')
    writer.writerow(['栏目','编号','对应考点','本站插图进度','默认与对照图数','新版对照或解答图数','原卷入口','页面路径'])
    required = {'知识讲解':161,'练习题':805,'知识手册':501,'实验':39,'真题解析':3343,'真题对读':322,'综合题':40}
    for kind, count in required.items():
        fully_drawn = {r[1] for r in rows if r[0] == kind and r[3] == '整图重绘'}
        assert len(fully_drawn) == count, (kind, len(fully_drawn), count)
    counts = Counter()
    for kind in dict.fromkeys(row[0] for row in rows):
        group = sorted((r for r in rows if r[0]==kind),key=lambda r:r[1])
        counts.update(r[3] for r in group)
        print(kind,len(group),dict(Counter(r[3] for r in group)),sum(r[4] for r in group),'views')
        assert len(set(r[1] for r in group))==len(group)
        writer.writerows(group)
    if args.write:
        TARGET.write_bytes(buf.getvalue().encode('utf-8'))
    if args.check and TARGET.read_text(encoding='utf-8')!=buf.getvalue():
        raise SystemExit('Stale inventory. Run python3 tools/art_inventory.py --write after reviewing the changes.')
    if args.full and counts['整图重绘']!=len(rows):
        raise SystemExit(f'{len(rows)-counts["整图重绘"]} entries still need full artwork.')

if __name__=='__main__':
    main()
