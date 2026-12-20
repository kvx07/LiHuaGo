"""Exercise stage seven using the checked-in website and original-paper ledger.

python3 tools/exam_matching.py
python3 tools/exam_matching.py --quick --sources /tmp/matches.tsv

Each row of the optional TSV identifies an original, the adapted objective and
the two authored questions. No external requests are made. The tests check
delivery and scoring against the keys. Scientific review is a separate step.
"""
import argparse
import csv
import os
import re
from pathlib import Path

from playwright.sync_api import sync_playwright

from exercise_all import BASE, DOCS, local
from figure_audit import LAYOUT


PILOTS = ['P04-3', 'P05-2', 'C06-2', 'C10-2']
DATA = DOCS.parent / 'data'

CHECK = r"""() => {
  const need=(a,key)=>{if(!a)throw Error(key)}
  const prior=db, whole=new Set(skills.map(s=>s.id))
  const all=Object.keys(pastItems)
  const rows=[], issued=new Set(), seen=new Set()
  const keys=ms=>ms.map(m=>m.item.key).join(' ')
  const ordered=papers.flatMap(p=>p.items.map(it=>it.key)).join(' ')
  const pick=(s,opts={})=>examMatches(s,{scope:whole,playable:true,limit:1,...opts})[0]
  const learn=(s,n)=>s.qs.slice(0,n).forEach(q=>record(q,true,false,8,'mission'))
  let formulas=0, top=0, old=0, isolated=0
  try{
    need(whole.size===161 && Object.keys(examLinks).length===whole.size,'topic coverage')
    need(!examMatches('unknown').length && !examMatches(null).length,'bad topic')
    for(const s of skills){
      db=initial()
      const id=s.id, links=examLinks[id], tasks=Object.values(links)
      const stages=tasks.map(x=>x.level)
      if(stages.includes(3)) top++
      need(stages.includes(1)&&stages.includes(2)&&(s.priority!==1||stages.includes(3)),id+' levels')
      need(!examMatches(s,{limit:0}).length,id+' zero limit')
      const pool=examMatches(s,{scope:whole})
      need(pool.length===all.filter(k=>pastItems[k].ids.includes(id)).length,id+' incomplete paper set')
      need(keys(pool)===keys(examMatches(id,{items:pool.map(x=>x.item).reverse(),scope:whole})),id+' source order')
      for(const scope of ['first','comp','main','only-'+s.code]){
        const ids=scopeTopics(s.sub,scope)
        const exact=examMatches(s,{scope,strict:true})
        need(exact.length===pool.filter(m=>visibleExam(m.item,ids)).length,id+' strict count')
        need(exact.every(m=>visibleExam(m.item,ids)&&m.outside.length===0),id+' outside '+scope)
        const extracts=examMatches(s,{scope,strict:true,playable:true})
        need(extracts.every(m=>visibleExam(m.item,ids)&&m.prerequisites.every(p=>ids.has(p.id))),id+' strict extract')
        const offered=examMatches(s,{scope,playable:true})
        need(offered.every(m=>!m.outside.length||m.reason.includes('超出')),id+' scope warning')
        need(!exact.length||!examMatches(s,{scope})[0].outside.length,id+' outside despite in-scope choice')
      }
      for(const m of pool){
        const {item}=m
        need(!m.outside.length&&m.primary===(item.ids[0]===id)&&m.reason&&m.goal,id+' role')
        need(item.level===m.level&&m.priority.every(Number.isFinite),item.key+' difficulty')
      }
      for(const [key,x] of Object.entries(links)){
        const {item,level,goal,prerequisites}=x
        const m=pick(s,{items:[item,item]})
        need(item===pastItems[key]&&item.ids.includes(id)&&!seen.has(key),key+' source')
        seen.add(key)
        need(m.level===level&&m.goal===goal&&m.item===item&&[1,2,3].includes(level),key+' task level')
        need(m.needs.length===prerequisites.length&&prerequisites.every(p=>whole.has(p.id)&&p!==s),key+' prereq')
        need(new Set(prerequisites).size===prerequisites.length&&item.task&&item.method,key+' original')
        const written=[]
        for(const a of [x.drill,x.variant]){
          const {caption,prompt,options,hints,feedback}=a
          need(!issued.has(prompt)&&a.key===0&&feedback[0]===a.explanation,key+' unique task')
          issued.add(prompt)
          need(options.length===3&&new Set(options).size===3&&new Set(feedback).size===3&&
               feedback.length===3&&hints.length===2&&new Set(hints).size===2,key+' choices')
          for(const t of [goal,caption,prompt,...options,...hints,...feedback]){
            need(!!t.trim()&&!/undefined|NaN|Infinity/.test(t)&&!(t.split('$').length%2===0),key+' invalid '+t)
            for(const [,expr] of t.matchAll(/\$([^$]+)\$/g)){
              // A terminal dash on an open chain denotes a bond. An unescaped
              // trailing "-" would be typeset by mhchem as a negative charge.
              need(!/\\ce\{-(?:O|CH2)-[^{}]*-\}/.test(expr),key+' polymer bond')
              katex.renderToString(expr,{strict:'ignore',throwOnError:true})
              formulas++
            }
          }
          written.push(caption)
        }
        rows.push([id,s.name,key,m.role,item.level,level,prerequisites.map(p=>p.id).join(' '),goal,...written])
        if(!m.primary){
          isolated++
          db.originals[key]={correct:false,due:today()}
          need(!pick(s,{items:[item]}).reason.includes('待订正'),key+' collateral failure')
          db.originals={}
        }
      }
      const first=pick(s)
      need(first.target===1&&first.level===1,id+' novice')
      if(tasks.some(t=>t.item.p.year>first.item.p.year))old++
      insight(s).placement={day:today(),base:[0,0]}
      record(s.qs[0],true,false,10,'mission')
      record(s.qs[2],true,false,10,'mission')
      need(placementReady(s)&&pick(s).target===2&&pick(s).level===2&&
           !won(s.qs[1])&&!won(s.qs[3]),id+' two-question shortcut')
      record(s.qs[1],false,false,10,'mission')
      need(!placementReady(s)&&pick(s).target===1,id+' known gap overrides shortcut')
      db=initial()
      record(s.qs[0],true,true,10,'mission')
      record(s.qs[1],true,false,10,'mission')
      need(pick(s).target===1,id+' hint promoted')
      learn(s,2)
      need(pick(s).target===2&&pick(s).level===2,id+' intermediate')
      learn(s,4)
      need(pick(s).target===3&&pick(s).level===Math.max(...stages),id+' independent')
      db.pairs[id]={weak:true}
      need(pick(s).level===1,id+' confusion')
      db.pairs={}
      record(s.qs[3],false,false,10,'mission')
      need(pick(s).level===2,id+' advanced gap')
      db=initial()
      const paper={key:first.item.key,started:false}
      db.voyages[id]={paper,tasks:{}}
      learn(s,4)
      need(pick(s).item===first.item&&!pick(s).reason.includes('上次'),id+' pin before answer')
      Object.assign(paper,{started:true,drill:true,variant:false})
      need(pick(s).item===first.item&&pick(s).reason.includes('上次'),id+' resume')
      paper.variant=true
      need(pick(s).item!==first.item,id+' no rotation')
      db.voyages[id].tasks[tripQuestionKey(7,1,paper.key)]={solo:true,weak:true}
      need(pick(s).item===first.item&&pick(s).reason.includes('换了条件'),id+' recent miss')
      db=initial()
    }
    const belt=bySkill['P04-3']
    learn(belt,4)
    need(pick(belt,{scope:'first'}).level===2&&pick(belt,{scope:'main'}).level===3,'future prerequisites')
    record(bySkill['P14-2'].qs[0],false,false,9,'mission')
    need(pick(belt).level===2,'known prerequisite error')
    learn(bySkill['P14-2'],2)
    need(pick(belt).level===3,'prerequisite restored')
    const error=examLinks['P04-3']['P2024-北京-10'].item
    db.originals[error.key]={correct:false,due:today()}
    need(pick(belt).item===error,'review original mistake')
    db=initial()
    const cell=pick('C06-2',{scope:'comp'})
    need(cell.outside.length&&cell.reason.includes('超出')&&cell.level===1,'isolated early step')
    need(papers.flatMap(p=>p.items.map(it=>it.key)).join(' ')===ordered,'ledger mutated')
    need(isolated>0&&old>0,'secondary and earlier papers')
    return {rows,formulas,top,old,isolated,count:issued.size,active:Object.keys(islandMissions)}
  }finally{
    db=prior
  }
}"""


def references(rows, report):
    def read(name):
        with (DATA / name).open(encoding='utf-8-sig', newline='') as file:
            return list(csv.reader(file))[1:]

    physical = {r[0]: r for r in read('physics-sources.csv')}
    chemical = {r[0] + '-' + r[1]: r for r in read('chemistry-sources.csv')}
    catalog = []
    for row in rows:
        key = row[2]
        code, number = key.rsplit('-', 1)
        if code.startswith('P'):
            fields = physical[code]
            pages = [v.split('/') for v in fields[5].split()]
            _, original, page = next(a for a in pages if a[0] == number)
            assert int(page) <= int(fields[3]), key
            url, digest = fields[2] + '#page=' + page, fields[4]
        else:
            fields = chemical[key]
            original = number
            url, digest = fields[6:8] if fields[6] else fields[8:10]
        assert url.startswith('https://') and re.fullmatch('[a-f0-9]{64}', digest), key
        catalog.append(row + [original, url, digest])
    header = '关卡 名称 题库索引 角色 原卷难度 改编难度 前置 教学目标 改编 迁移 卷面题号 原卷来源 SHA256'.split()
    if report:
        with report.open('w', encoding='utf-8-sig', newline='') as f:
            writer = csv.writer(f, delimiter='\t', lineterminator='\n')
            writer.writerow(header)
            writer.writerows(catalog)
    else:
        with (DATA / 'challenge-sources.tsv').open(encoding='utf-8-sig', newline='') as f:
            expected = [header] + [list(map(str, r)) for r in catalog]
            assert list(csv.reader(f, delimiter='\t')) == expected, (
                'Challenge sources changed. Regenerate with --sources data/challenge-sources.tsv'
            )


ART = r"""()=>{
  window.figIndex=new Map()
  const bodies=new Set()
  for(const [id,links] of Object.entries(examLinks)){
    for(const [key,{item}] of Object.entries(links)){
      for(const variant of [false,true])for(const solved of [false,true]){
        const draw=()=>examMissionArt(item,variant,solved,id)
        const raw=draw()
        if(!raw)throw Error(key+' missing scene')
        if(/(?:width|height|r|rx|ry)="-\d*\.?\d+"/.test(raw))throw Error(key+' negative size')
        const body=raw.replace(/(?:aria-label|title)="[^"]*"/g,'').replace(/<title>[^<]*<\/title>/g,'')
        if(bodies.has(body))throw Error(key+' duplicate scene')
        bodies.add(body)
        const answer=links[key][variant?'variant':'drill'].options[0]
        if(!solved&&!answer.includes('$')&&answer.length>=6&&body.replace(/<[^>]*>/g,' ').includes(answer))
          throw Error(key+' copied answer')
        if(!solved&&/解题图|(?:正确|参考)答案/.test(raw))throw Error(key+' solution before submission')
        if(raw!==examMissionArt(item,variant,solved))throw Error(key+' ambiguous scene')
        figIndex.set([id,key,Number(variant),Number(solved)].join('/'),draw)
      }
    }
  }
  return [...figIndex.keys()]
}"""

PRACTICE = r"""async rows=>{
  const need=(a,what)=>{if(!a)throw Error(location.hash+' @'+innerWidth+' '+what)}
  const q=sel=>document.querySelector(sel)
  const click=n=>{
    const el=q('[data-quest="'+n+'"]')
    need(el&&!el.disabled,'missing '+n)
    el.click()
  }
  const art=()=>q('.quest-illustration svg[role="img"]')?.getAttribute('aria-label')||''
  const layout=()=>{
    islandMath.typeset(q('#questPage'))
    need(!islandMath.errors.length&&!q('.katex-error,.math-error'),'math')
    need(document.documentElement.scrollWidth<=innerWidth+1,'page overflow')
    const box=q('.quest-tutor').getBoundingClientRect()
    for(const el of document.querySelectorAll('.quest-choice,#questPrompt,#questFeedback,#questHints')){
      const rect=el.getBoundingClientRect()
      need(rect.left>=box.left-1&&rect.right<=box.right+1,'clipped '+el.className)
      const written=islandMath.source(el).match(/\$[^$]+\$/g)||[]
      need(el.querySelectorAll('.katex').length===written.length,'unrendered math')
    }
  }
  for(const [id,key] of rows){
    const s=bySkill[id],link=examLinks[id][key]
    db=initial()
    db.subject=s.sub
    for(const [i,a] of [link.drill,link.variant].entries()){
      const route=tripRoute(s,7,i,key)
      jump(route,true)
      await Promise.resolve()
      const rec=tripTask(s,7,i,key)
      const choose=k=>{click('pick'+rec.order.indexOf(k));click('answer')}
      const pep=()=>islandMath.source(q('#questFeedback p'))
      need(location.hash==='#/'+route&&tripState(s).paper.key===key,'route')
      need(validVoyages(db)&&rec.order.length===3&&new Set(rec.order).size===3,'invalid choice order')
      need(islandMath.source(q('#questPrompt'))===a.prompt,'different prompt')
      const displayed=()=>[...document.querySelectorAll('.quest-choice>span')].map(islandMath.source)
      need(displayed().length===3&&displayed().every((x,j)=>x===a.options[rec.order[j]]),'different choice')
      const before=art()
      need(before===a.caption+' · 条件图','wrong scene')
      need(!q('#questHints,#questFeedback,.quest-choice.right'),'leak')
      layout()
      for(const k of [1,2]){
        choose(k)
        need(rec.result==='wrong'&&pep()===a.feedback[k]&&!q('.quest-choice.right')&&art()===before,'wrong feedback')
        layout()
        click('adjust')
      }
      for(let h=1;h<=2;h++){
        click('hint')
        need(rec.help&&rec.hints===h&&art()===before&&
             document.querySelectorAll('#questHints p').length===h&&!q('.quest-choice.right'),'hint')
      }
      layout()
      choose(0)
      need(rec.result==='correct'&&!rec.solo&&pep()===a.explanation,'hint credit')
      need(art()===a.caption+' · 解题图','answer diagram')
      layout()
      click('retry')
      need(!rec.help&&!rec.hints&&!q('#questHints,#questFeedback,.quest-choice.right')&&art()===before,'retry')
      choose(0)
      need(rec.solo&&rec.result==='correct'&&validVoyages(db),'independent credit')
      need(!Object.keys(db.originals).length,'adaptation changed original score')
      need(tripDone(s,7)===(i===1),'challenge mark')
    }
    need(tripSaved(s).passedPaper===key,'answer group')
  }
  return rows.length*2
}"""


def reload_test(page):
    page.evaluate("()=>{db=initial();jump('quest/P04-3/7',true)}")
    snap = r"""()=>{
      const s=bySkill['P04-3'], v=tripSaved(s)
      const key=v.paper.key
      const row=tripTask(s,7,0,key)
      return [location.hash,key,row.order,row.hints||0,row.value,v.paper.started,validVoyages(db)]
    }"""
    initial = page.evaluate(snap)
    assert initial[0].startswith('#/quest/P04-3/7/1/') and not initial[5] and initial[6], initial
    page.reload(timeout=70_000)
    assert page.evaluate(snap) == initial
    assert '上次这两问' not in page.locator('.quest-origin p').inner_text()
    page.locator('[data-quest="pick1"]').click()
    page.locator('[data-quest="hint"]').click()
    after = page.evaluate(snap)
    assert after[3] == 1 and after[4] == after[2][1] and after[6], after
    page.reload(timeout=70_000)
    assert page.evaluate(snap) == after, 'selection changed after reload'
    assert page.evaluate(r"""()=>{
      const s=bySkill['P04-3'], key=tripSaved(s).paper.key
      const row=tripTask(s,7,0,key), original=row.order
      row.order=[0,0,2]
      const rejected=!validVoyages(db)
      row.order=original
      for(const mode of ['sprint','focus','explore']){
        db.traveler.mode=mode
        jump(tripRoute(s,7),true)
        if(tripSaved(s).paper.key!==key||tripTask(s,7,0,key).order!==original)return false
      }
      return rejected&&validVoyages(db)
    }""")


def run(browser, opts):
    errors = []
    page = browser.new_page(viewport={'width': 360, 'height': 820}, reduced_motion='reduce')
    page.route('**/*', local)
    page.on('pageerror', lambda exc: errors.append(str(exc)))
    page.goto(BASE + '#/quest/P04-3/7', timeout=70_000)
    page.evaluate('() => document.fonts.ready')
    audit = page.evaluate(CHECK)
    rows = audit['rows']
    references(rows, opts.sources)
    print(f"{len(rows)} original references, {audit['count']} questions, {audit['formulas']} formulas. "
          f"{audit['top']} three-level topics, {audit['isolated']} secondary tags. "
          f"{audit['old']} first choices precede a newer source.", flush=True)
    reload_test(page)
    drawings = page.evaluate(ART)
    assert len(drawings) == 2 * audit['count'], 'Two scenes per challenge'
    for width in (276, 480):
        for offset in range(0, len(drawings), 72):
            result = page.evaluate(LAYOUT, [width, drawings[offset:offset + 72]])
            assert not result['faults'], (width, result['faults'][:8])
    print(f'Checked {len(drawings)} drawings at two sizes.', flush=True)
    active = set(PILOTS if opts.quick else audit['active'])
    assert set(PILOTS).issubset(audit['active'])
    if opts.full:
        assert len(active) == 161, f'Only {len(active)} active missions'
    paths = [(row[0], row[2]) for row in rows if row[0] in active]
    for width in (320, 1280):
        page.set_viewport_size({'width': width, 'height': 840})
        total = 0
        for offset in range(0, len(paths), 12):
            total += page.evaluate(PRACTICE, paths[offset:offset + 12])
        print(f'Checked {total} questions across {len(active)} active missions at {width}px.', flush=True)
    page.close()
    assert not errors, errors[:5]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--sources', type=Path, help='Optional citation report file')
    group = parser.add_mutually_exclusive_group()
    group.add_argument('--quick', action='store_true', help='Exercise the four pilot routes and all data')
    group.add_argument('--full', action='store_true', help='Require all 161 topics to have playable routes')
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'),
                                     args=['--no-sandbox', '--disable-background-networking'])
        run(browser, parser.parse_args())
        browser.close()


if __name__ == '__main__':
    main()
