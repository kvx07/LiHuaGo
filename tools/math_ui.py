"""Check native LaTeX formulas in a real browser on dev.html or the packed release.

Run: python3 tools/math_ui.py [published url]
Uses the local Playwright install and the same route fixture as smoke.py.
"""
import os
import sys
from playwright.sync_api import sync_playwright
from exercise_all import BASE, local


def touch_rubric(browser, url):
    # The superscript in the third criterion used to steal taps from the
    # second. Tap the text area of each row, not the little checkbox itself.
    ctx = browser.new_context(viewport={"width": 360, "height": 710},
                              is_mobile=True, has_touch=True, device_scale_factor=2)
    page = ctx.new_page()
    if url == BASE:
        page.route(BASE + "**", local)
    page.goto(url + "#/quest/C13-1/6/4", timeout=60000)
    page.fill("#questField", "X³⁺ 有 23 个电子，中性原子有 26 个电子。")
    page.locator('[data-quest="answer"]').tap()
    rows = page.locator(".quest-rubric label")
    rows.last.locator(".katex").first.wait_for()
    page.evaluate("document.fonts.ready")
    assert rows.count() == 3
    for i in range(3):
        row = rows.nth(i)
        row.tap(timeout=4000)
        checked = rows.locator("input").evaluate_all("nodes=>nodes.map(el=>el.checked)")
        assert checked == [n <= i for n in range(3)], (i, checked)
    ctx.close()


def run(browser, url):
    touch_rubric(browser, url)
    ctx = browser.new_context(viewport={"width": 1440, "height": 950}, reduced_motion="reduce")
    page = ctx.new_page()
    page.set_default_timeout(10000)
    errors, failed = [], []
    page.on("pageerror", lambda exc: errors.append(str(exc)))
    page.on("response", lambda r: failed.append((r.url, r.status)) if r.status >= 400 else None)
    if url == BASE:
        page.route(BASE + "**", local)
    page.goto(url, wait_until="load", timeout=60000)
    js = page.evaluate

    def jumped(route):
        js("r=>jump(r)", route)
        page.wait_for_timeout(180)

    assert js("typeof katex==='object' && typeof islandMath==='object'"), "KaTeX/math runtime missing"
    assert js("typeof plainMath==='function' && typeof islandMath.source==='function'")

    # The whole handbook and teaching corpus should expose migrated LaTeX.
    stats = js(
        """()=>{
          const has=s=>typeof s==='string' && s.includes('$')
          const hs=Object.values(handbook), fs=skills
          return {
            handbookFormula:hs.filter(l=>[l.name,l.statement,l.why,l.limit,l.task.prompt,l.task.explanation,...l.task.options].some(has)).length,
            handbookOptions:hs.filter(l=>l.task.options.some(has)).length,
            handbookExplanations:hs.filter(l=>has(l.task.explanation)).length,
            lessonsFormula:fs.filter(s=>[s.name,s.lead,s.why,s.rule,s.trap].some(has)||s.qs.some(q=>[q.text,q.hint,q.solution].some(has)||(typeof q.ans==='string'&&has(q.ans))||(Array.isArray(q.ans)&&q.ans.some(has))||(q.ans?.points||[]).some(has))||[s.transfer.text,s.transfer.hint,s.transfer.solution].some(has)).length,
            notesFormula:Object.values(notes).filter(n=>[n.question,n.example,n.solution,n.recall,n.check,...n.steps].some(has)).length,
            total:hs.length,
          }
        }"""
    )
    assert stats["handbookFormula"] >= 400, stats
    assert stats["handbookOptions"] >= 280, stats
    assert stats["handbookExplanations"] >= 330, stats
    assert stats["lessonsFormula"] >= 150, stats
    assert stats["notesFormula"] >= 150, stats

    # Sample both subjects and verify every visible handbook field round-trips to source.
    samples = js(
        """()=>{
          const out=[]
          for(const sub of ['P','C']){
            const pool=Object.values(handbook).filter(l=>l.sub===sub && l.statement.includes('$') && l.task.options.some(x=>x.includes('$')) && l.task.explanation.includes('$'))
            for(const i of [0, Math.floor(pool.length/2), pool.length-1]){
              const l=pool[i]
              if(l && !out.some(x=>x.id===l.id))out.push({id:l.id,sub:l.sub,key:l.task.key})
            }
          }
          return out
        }"""
    )
    assert len(samples) >= 4, samples
    for sample in samples:
        lid = sample["id"]
        jumped("handbook/" + sample["sub"] + "/" + lid)
        page.wait_for_function("document.querySelector('.guide-statement .katex, .guide-statement .katex-error')")
        result = js(
            """id=>{
              const l=handbook[id], body=document.querySelector('.knowledge-body'), st=document.querySelector('.guide-statement')
              const optionSpans=[...document.querySelectorAll('#guideAssess [data-forecast]')].map(b=>islandMath.source(b.children[1]||b))
              return {
                statement:islandMath.source(st)===l.statement,
                why:islandMath.source(body).includes(l.why),
                limit:islandMath.source(body).includes(l.limit),
                prompt:islandMath.source(document.querySelector('#guideAssess .guide-problem'))===l.task.prompt,
                options:l.task.options.every(o=>optionSpans.includes(o)),
                katex:st.querySelectorAll('.katex').length,
                errors:document.querySelectorAll('#app .katex-error').length,
                runtimeErrors:islandMath.errors.length,
                title:document.title,
              }
            }""",
            lid,
        )
        assert result["statement"] and result["why"] and result["limit"] and result["prompt"] and result["options"], (lid, result)
        assert result["katex"] >= 1 and result["errors"] == 0 and result["runtimeErrors"] == 0, (lid, result)
        assert "$" not in result["title"] and "\\" not in result["title"], result["title"]

    # Clicking an answer dynamically inserts the explanation with typeset math.
    dynamic = [s for s in samples if "P" == s["id"][0]] or samples
    lid = dynamic[0]["id"]
    jumped("handbook/" + lid[0] + "/" + lid)
    dynamic_ok = js(
        """id=>{
          const l=handbook[id]
          document.querySelector('#guideAssess [data-forecast="'+l.task.key+'"]').click()
          return true
        }""",
        lid,
    )
    assert dynamic_ok
    page.wait_for_function("document.querySelector('.change-response') && document.querySelector('.change-response .katex, .change-response .math-error')")
    result = js(
        """id=>({
          source:islandMath.source(document.querySelector('.change-response')).includes(handbook[id].task.explanation),
          katex:document.querySelector('.change-response').querySelectorAll('.katex').length,
          errors:document.querySelector('#guideAssess .katex-error')?.outerHTML||''
        })""",
        lid,
    )
    assert result["source"] and result["katex"] >= 1 and not result["errors"], result

    # Teaching notes and the per-lesson formula strip.
    lesson_samples = js(
        """()=>{
          const out=[]
          for(const sub of ['P','C']){
            const pool=skills.filter(s=>s.sub===sub && (s.rule.includes('$')||notes[s.id]?.steps.some(x=>x.includes('$'))))
            for(const i of [0, Math.floor(pool.length/2), pool.length-1]){
              const s=pool[i]
              if(s && !out.some(x=>x.id===s.id))out.push({id:s.id,sub:s.sub,hasContent:notes[s.id]?.steps.some(x=>x.includes('$'))})
            }
          }
          return out
        }"""
    )
    assert len(lesson_samples) >= 4, lesson_samples
    for sample in lesson_samples:
        sid = sample["id"]
        jumped("lesson/" + sid)
        page.wait_for_function("document.querySelector('.derivation .katex, .derivation .math-error, .method-strip .katex, .method-strip .math-error')")
        result = js(
            """id=>{
              const s=bySkill[id], n=notes[id], deriv=document.querySelector('.derivation'), rule=document.querySelector('.method-strip strong')
              const source=islandMath.source(deriv)
              return {
                rule:!rule || islandMath.source(rule)===s.rule,
                steps:n.steps.every(x=>source.includes(x)),
                katex:document.querySelectorAll('#preview .katex, #preview .math-error').length,
                errors:document.querySelectorAll('#app .katex-error').length,
                runtimeErrors:islandMath.errors.length,
                overflow:document.documentElement.scrollWidth>innerWidth+1,
              }
            }""",
            sid,
        )
        assert result["rule"] and result["steps"] and result["katex"] >= 1, (sid, result)
        assert result["errors"] == 0 and result["runtimeErrors"] == 0 and not result["overflow"], (sid, result)

    # The observer must also handle dialogs/popups created after the initial render.
    page.evaluate(
        r"""() => pop('公式弹窗', '<p>行内 $x^2+\\frac{a}{b}$ 与展示 $$\\Delta E_k=\\dfrac12 mv^2$$。</p>')"""
    )
    page.wait_for_function("document.querySelector('#modal[open] .math-display')")
    modal = js(
        """()=>({
          katex:document.querySelectorAll('#modal .katex').length,
          display:document.querySelectorAll('#modal .math-display').length,
          source:islandMath.source(document.querySelector('#modal p')),
          errors:document.querySelectorAll('#modal .katex-error').length
        })"""
    )
    assert modal["katex"] == 2 and modal["display"] == 1 and modal["errors"] == 0, modal
    assert r"$x^2+\frac{a}{b}$" in modal["source"] and r"$$\Delta E_k=\dfrac12 mv^2$$" in modal["source"], modal["source"]
    page.evaluate("closePop()")

    # printHandout builds a fresh hidden copy and calls window.print() synchronously:
    # the copy must be typeset before the print snapshot, not on the next microtask.
    page.evaluate("()=>{window.print=()=>{window.__printed=true}}")
    page.evaluate("printGuide([handbook['PB312a']])")
    page.wait_for_function("document.querySelector('#modal[open] .paper-preview .katex')")
    page.click("#printHandout")
    page.wait_for_function("window.__printed===true")
    printed = js(
        """()=>{
          const copy=document.querySelector('#paperCopy')
          return {
            katex:copy?.querySelectorAll('.katex').length||0,
            errors:copy?.querySelectorAll('.katex-error').length||0,
            source:copy?islandMath.source(copy):'',
          }
        }"""
    )
    assert printed["katex"] >= 2 and printed["errors"] == 0, printed
    assert printed["source"].count("$") >= 4, printed["source"][:240]
    page.evaluate("closePop()")

    # Content hidden at initial render (method card, move hint) must be re-fit
    # as soon as its `hidden` attribute is removed, not only after a resize.
    js("handlers.sub('C')")
    assert js("!!pastItems['C2024-河北-2']")
    js("jump('item/C/'+encodeURIComponent('C2024-河北-2'))")
    page.wait_for_timeout(180)
    page.evaluate("document.querySelector('#seePrompt').click()")
    page.wait_for_timeout(120)
    assert js("document.documentElement.scrollWidth<=innerWidth+1"), "moveHint reveal overflows"
    page.evaluate("document.querySelector('#openMethod').click()")
    page.wait_for_timeout(250)
    reveal = js(
        """()=>({
          hidden:document.querySelector('#methodCard').hidden,
          overflow:document.documentElement.scrollWidth>innerWidth+1,
          katex:document.querySelectorAll('#methodCard .katex').length,
          errors:document.querySelectorAll('#methodCard .katex-error').length
        })"""
    )
    assert not reveal["hidden"] and not reveal["overflow"] and reveal["katex"] >= 1 and not reveal["errors"], reveal

    # Plain-text search still finds both symbolic and chemical queries.
    jumped("handbook/P")
    page.fill("#guideInput", "q1q2")
    page.wait_for_timeout(300)
    assert page.locator(".guide-row").count() >= 1, "symbol search returned no rows"
    assert "点电荷与库仑力" in page.locator("#guideHits").inner_text()
    js("handlers.sub('C')")
    jumped("handbook/C")
    page.fill("#guideInput", "Fe3+")
    page.wait_for_timeout(300)
    assert page.locator(".guide-row").count() >= 1, "chemistry search returned no rows"
    page.fill("#guideInput", "")
    page.wait_for_timeout(200)

    # Real font loading, not just CSS declarations.
    fonts = js(
        """()=>({
          ready:document.fonts.check('16px KaTeX_Main'),
          loaded:[...document.fonts].filter(f=>f.family.includes('KaTeX') && f.status==='loaded').map(f=>f.family)
        })"""
    )
    assert fonts["ready"] and fonts["loaded"], fonts

    # No horizontal page growth on phones/tablets/desktop for formula-heavy content.
    page_widths = [320, 360, 375, 390, 540, 768, 1024, 1440]
    for width in page_widths:
        page.set_viewport_size({"width": width, "height": 900})
        for route in ["handbook/C/CA21f", "handbook/P/" + dynamic[0]["id"], "lesson/" + lesson_samples[0]["id"], "lesson/" + lesson_samples[-1]["id"]]:
            jumped(route)
            result = js(
                """()=>({
                  overflow:document.documentElement.scrollWidth>innerWidth+1,
                  hiddenMath:[...document.querySelectorAll('#app .katex')].filter(el=>{
                    if(!el.getClientRects().length)return false
                    const r=el.getBoundingClientRect()
                    return r.width<1 || r.height<1
                  }).length,
                  errors:document.querySelectorAll('#app .katex-error').length
                })"""
            )
            assert not result["overflow"] and not result["hiddenMath"] and not result["errors"], (width, route, result)

    # Print media must not clip display formulas.
    page.emulate_media(media="print")
    rule = js(
        """()=>{
          const el=document.querySelector('.math-display')
          return el ? getComputedStyle(el).overflowX : 'none'
        }"""
    )
    page.emulate_media(media="screen")
    assert rule in ("visible", "none"), rule

    assert not errors, errors[:8]
    assert not failed, failed[:8]
    print("PASS math UI:", url, "|", stats, "|", len(samples), "handbook leaves,", len(lesson_samples), "lessons,", len(page_widths), "widths.")
    ctx.close()


if __name__ == "__main__":
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM", "/usr/bin/chromium"))
        try:
            run(browser, sys.argv[1] if len(sys.argv) > 1 else BASE)
        finally:
            browser.close()
