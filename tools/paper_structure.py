"""Thermodynamics and chemical structure paper figures, checked locally.

With no argument, test all entries assigned to this workbook. Pass one or
more paper keys or inclusive 1-based ranges for independent spot checks.
Tests exercise live controls and do not require original scan files.
"""
import os
import re
import sys

from playwright.sync_api import sync_playwright

from exam_figures import STEPS
from exercise_all import load_all_diagrams, BASE, DOCS, local
from figure_audit import LAYOUT
from pairs import INSTALL


INDEX = r"""keys=>{
  window.figIndex=new Map()
  const seen=new Map()
  const need=(v,msg)=>{if(!v)throw Error(msg)}
  for(const key of keys){
    const figure=examScenes[key],source=pastItems[key]
    need(figure&&source&&figure.steps.length>=2,'missing '+key)
    const labels=new Set()
    for(const [i,[title,caption]] of figure.steps.entries()){
      const id=key+'/'+i, html=figure.plate(i)
      const root=document.createElement('div')
      root.innerHTML=html
      const svg=root.querySelector('svg[role=img]'),name=svg?.getAttribute('aria-label')
      need(title&&!labels.has(title)&&!!caption===!!i,'step '+id)
      labels.add(title)
      need(name?.startsWith('教学示意')&&svg.querySelector('title'),'alt '+id)
      need(!svg.querySelector('foreignObject,script,image,[id]'),'nonlocal '+id)
      const tags=[...svg.querySelectorAll('text')]
      need(tags.every(t=>+t.getAttribute('font-size')>=13),'small type '+id)
      const art=svg.innerHTML.replace(/<(title|desc)>[^<]*<\/\1>/g,'')
      need(!seen.has(art),'reused step '+id+' and '+seen.get(art))
      seen.set(art,id)
      if(!i){
        need(paperDiagram(source)===pixelFigures.transform(html),'preview '+id)
        need(!/答案|故选|应选|正确选项|错误选项/.test(name+svg.textContent),'early answer '+id)
      }
      figIndex.set('paper/'+id,()=>pixelFigures.transform(figure.plate(i)))
    }
  }
  return [...figIndex.keys()]
}"""


def select(source, specs):
    keys = re.findall(r"""examFigure\(\s*['"](C20\d\d-[^'"]+-\d+)['"]""", source)
    assert keys and len(keys) == len(set(keys))
    if not specs:
        return keys
    result = []
    for spec in specs:
        if spec in keys:
            result.append(spec)
        else:
            start, _, end = spec.partition('-')
            a, b = int(start), int(end or start)
            assert 1 <= a <= b <= len(keys), spec
            result.extend(keys[a-1:b])
    return list(dict.fromkeys(result))


def inspect(page, keys, errors, interactive=True):
    plates = page.evaluate(INDEX, keys)
    for width in (266, 480):
        for i in range(0, len(plates), 42):
            results = page.evaluate(LAYOUT, [width, plates[i:i+42]])
            assert not results['faults'], results['faults'][:8]
    print(len(keys), 'questions,', len(plates), 'native stages checked', flush=True)
    if interactive:
        page.evaluate(INSTALL)
        for width in (320, 1160):
            page.set_viewport_size({'width': width, 'height': 850})
            n = 0
            for i in range(0, len(keys), 7):
                n += page.evaluate(STEPS, keys[i:i+7])
                assert not errors, errors[:4]
            assert n == len(plates), (n, len(plates))
            print(width, 'px,', n, 'states, study, recall, zoom and test views', flush=True)
    assert not errors, errors[:4]


if __name__ == '__main__':
    source = (DOCS / 'paper-structure.js').read_text()
    chosen = select(source, sys.argv[1:])
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'))
        page = browser.new_page(reduced_motion='reduce')
        faults = []
        page.on('pageerror', lambda e: faults.append(str(e)))
        page.route('**/*', lambda r: local(r) if r.request.url.startswith(BASE) else r.abort())
        page.goto(BASE, timeout=120000)
        load_all_diagrams(page)
        inspect(page, chosen, faults)
        browser.close()
