"""Check every chemistry exam plate registered in docs/paper-organic.js.

Run without arguments to audit the whole file. For a spot check, pass
a question key or an inclusive range of 1-based positions (e.g. 1-8).
"""
import os
import re
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

from exercise_all import load_all_diagrams, BASE, DOCS, local
from exam_figures import STEPS
from figure_audit import LAYOUT
from pairs import INSTALL


INDEX = r"""keys=>{
  window.figIndex=new Map()
  const drawings=new Map()
  const need=(ok,key,msg)=>{if(!ok)throw Error(key+' '+msg)}
  let count=0
  for(const k of keys){
    const item=pastItems[k],scene=examScenes[k]
    need(item&&scene&&scene.steps.length>=2,k,'missing solution')
    need(!scene.steps[0][1]&&scene.steps.every((s,i)=>s[0]&&(!i||s[1])),k,'captions')
    for(const [i,s] of scene.steps.entries()){
      const id='exam/'+k+(i?'/'+i:'')
      const plate=scene.plate(i)
      const div=document.createElement('div')
      div.innerHTML=plate
      const svg=div.querySelector('svg')
      const title=svg?.getAttribute('aria-label')
      need(title?.startsWith('教学示意')&&svg.querySelector('title'),id,'title')
      const words=Array.from(svg.querySelectorAll('text'))
      need(words.every(e=>+e.getAttribute('font-size')>=13),id,'font below 13')
      const key=svg.innerHTML.replace(/<title>.*?<\/title>/g,'')
      need(!drawings.has(key),id,'same as '+drawings.get(key))
      drawings.set(key,id)
      if(!i){
        need(paperDiagram(item)===pixelFigures.transform(plate),k,'preview')
        need(!/(?:选项|选择|答案|故选|应选)\s*[ABCD]/.test(title),k,'answer in title')
        need(!words.some(e=>/(?:故选|应选|答案是)\s*[ABCD]/.test(e.textContent)),k,'answer in preview')
      }
      figIndex.set(id,()=>pixelFigures.transform(scene.plate(i)))
      count++
    }
  }
  return [...figIndex.keys()]
}"""


def keys_for(args):
    source = (DOCS / "paper-organic.js").read_text()
    keys = re.findall(r"examFigure\(\s*['\"](C20\d\d-[^'\"]+-\d+)['\"]\s*,", source)
    assert keys and len(keys) == len(set(keys))
    if not args:
        return keys
    chosen = []
    for spec in args:
        if spec in keys:
            chosen.append(spec)
            continue
        lo, _, hi = spec.partition("-")
        assert 1 <= int(lo) <= int(hi or lo) <= len(keys), spec
        chosen.extend(keys[int(lo) - 1:int(hi or lo)])
    return list(dict.fromkeys(chosen))


def geometry(page, keys, widths=(270, 480)):
    ids = page.evaluate(INDEX, keys)
    for width in widths:
        faults = []
        for i in range(0, len(ids), 50):
            batch = ids[i:i + 50]
            result = page.evaluate(LAYOUT, [width, batch])
            faults.extend(result["faults"])
            assert result["measure"]["scenes"] == len(batch)
        assert not faults, (width, faults[:18])
    return len(ids)


def run(browser, keys):
    errors = []
    page = browser.new_page(viewport={"width": 320, "height": 850}, reduced_motion="reduce")
    page.route(BASE + "**", local)
    page.on("pageerror", lambda err: errors.append(str(err)))
    page.goto(BASE, timeout=120000)
    load_all_diagrams(page)
    page.evaluate(INSTALL)
    assert not errors, errors[:5]
    count = geometry(page, keys)
    print("PASS 270/480 px", len(keys), "items", count, "unique, labelled, measured frames", flush=True)
    for width in (320, 1160):
        page.set_viewport_size({"width": width, "height": 850})
        visits = 0
        for i in range(0, len(keys), 6):
            visits += page.evaluate(STEPS, keys[i:i + 6])
            assert not errors, errors[:4]
        assert visits == count, (visits, count)
        print("PASS", width, "px", len(keys), "items", visits,
              "views, reveal, math, zoom, recall, cards, exam report", flush=True)
    page.close()


if __name__ == "__main__":
    with sync_playwright() as pw:
        br = pw.chromium.launch(executable_path=os.getenv("CHROMIUM", "/usr/bin/chromium"))
        run(br, keys_for(sys.argv[1:]))
        br.close()
