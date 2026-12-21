"""逐题核查真题对读与跨章综合题。复用本地资源路由，不依赖外站或真实学习数据。"""

import os
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

from exercise_all import BASE, local
from pairs import INSTALL


# 以原始 SVG 的可见内容判重，更换标题、旁白或图层编号不算新图。
INVENTORY = r"""() => {
  const {need}=pairQA
  const seen=new Map(), graphics=new Map(), questions=new Set(), costs=[], sizes=[], labels=[]
  const parse=raw=>{
    const box=document.createElement('template')
    box.innerHTML=raw
    return box.content.querySelector('svg[data-study-view]')
  }
  // 描边字用前景和衬边做对比。其余文字在原图中测量位置，去掉文字后再从底图取色。
  const labelSamples=svg=>{
    const all=Array.from(svg.querySelectorAll('text'))
    const {width,height}=svg.viewBox.baseVal
    const holder=document.createElement('div')
    let base
    try{
      if(all.some(el=>!el.hasAttribute('stroke'))){
        holder.style.cssText='position:fixed;left:-2000px;top:0;visibility:hidden;contain:strict;width:'+width+'px;height:'+height+'px'
        document.body.append(holder)
        holder.append(svg)
        base=svg.getBoundingClientRect()
        need(Math.abs(width-base.width)<1&&Math.abs(height-base.height)<1,'取样图幅发生变形')
      }
      return all.map(el=>{
        const sample=[el.textContent,el.getAttribute('fill'),el.getAttribute('stroke')]
        if(sample[2]){
          need(+el.getAttribute('stroke-width')>=2&&el.getAttribute('paint-order')==='stroke','文字描边过细或挡住字形')
        }else{
          const b=el.getBoundingClientRect()
          sample.push(b.x-base.x,b.y-base.y,b.width,b.height)
        }
        return sample
      })
    }finally{holder.remove()}
  }
  const visit=(key,k,note,render)=>{
    const start=performance.now(),raw=render()
    costs.push(performance.now()-start)
    const svg=parse(raw)
    need(svg&&+svg.dataset.studyView===k&&svg.dataset.ink==='scene',key+' 层或画稿错误')
    need(svg.querySelector('title')?.textContent.includes(note)&&svg.getAttribute('aria-label').includes(note),key+' 朗读信息不全')
    need(!/[。！？]。/.test(svg.getAttribute('aria-label')),key+' 朗读标点重复')
    svg.querySelector('title').remove()
    const body=svg.innerHTML
    need(!seen.has(body),key+' 与 '+seen.get(body)+' 画面完全相同')
    seen.set(body,key)
    sizes.push(svg.querySelectorAll('*').length)
    for(const text of svg.querySelectorAll('text')){
      need(text.textContent.trim(),key+' 存在空白标注')
      need(!/\d\.\d{9,}|undefined|Infinity/.test(text.textContent),key+' 数值显示异常')
      labels.push(+text.getAttribute('font-size'))
    }
    need(!svg.querySelector('script, image, foreignObject'),key+' 非本地矢量')
    // 同一装置的变式也应反映数据、结构或条件的变化，不能只换标题和文字。
    const samples=window.studyPixelSources?labelSamples(svg):null
    svg.querySelectorAll('text').forEach(el=>el.remove())
    const signature=svg.innerHTML
    need(!graphics.has(signature),key+' 与 '+graphics.get(signature)+' 仅替换文字')
    graphics.set(signature,key)
    if(window.studyPixelSources){
      const {width,height}=svg.viewBox.baseVal
      window.studyPixelSources.push([key,width,height,new XMLSerializer().serializeToString(svg),samples])
    }
  }
  const ids=Object.keys(comparisons),items=Object.keys(caseFiles)
  const prompts=new Set()
  for(const [keys,source] of [[ids,pairModelPrompts],[items,caseModelPrompts]]){
    need(Object.keys(source).length===keys.length,'建模追问数量与题库不一致')
    for(const id of keys){
      const prompt=source[id]
      need(prompt?.length>=20&&prompt.includes('？')&&!prompts.has(prompt),id+' 缺少独立的建模追问')
      prompts.add(prompt)
    }
  }
  for(const id of ids){
    const pair=comparisonPlates[id]
    need(pair.neutral&&pair.sides.length===2,id+' 题组不完整')
    need(pair.question?.length>=15&&!questions.has(pair.question)&&!prompts.has(pair.question),id+' 缺少独立的读图问题')
    questions.add(pair.question)
    for(let i=0;i<2;i++)for(let k=0;k<4;k++){
      const note=pair.sides[i].notes[k]
      need(note?.length>=4,id+' 读图说明缺失')
      visit(id+'/'+i+'/'+k,k,note,()=>pixelFigures.transform(comparisonArt[id](i,k)))
    }
  }
  const trails=new Set()
  for(const id of items){
    const file=caseFiles[id],plate=casePlates[id],trail=caseTrail(file)
    need(trail?.length>=30&&!trails.has(trail),id+' 缺少本题独立的四问串讲')
    trails.add(trail)
    visit(id+'/0',0,plate.name,()=>caseImage(file))
    for(let j=0;j<4;j++)for(let k=1;k<4;k++){
      visit(id+'/'+j+'/'+k,k,plate.parts[j][k-1],()=>caseImage(file,j,k))
    }
  }
  need(ids.length===161&&items.length===40&&seen.size===1808,'图解覆盖数不正确')
  need(Math.min(...labels)>=12,'标签过小')
  costs.sort((a,b)=>a-b)
  return {ids,items,count:seen.size,prompts:prompts.size,labels:labels.length,smallest:Math.min(...labels),
    p95:+costs[Math.floor(costs.length*.95)].toFixed(3),nodes:Math.max(...sizes)}
}"""

# 对浮点尾差、空分组和其他不改变实际画面的属性，源码比对无法识别，另在浏览器中读回像素。
PIXELS = r"""async () => {
  const {need}=pairQA
  const seen=new Map(),canvas=document.createElement('canvas')
  const ctx=canvas.getContext('2d',{willReadFrequently:true})
  const images=window.studyPixelSources
  delete window.studyPixelSources
  const colors=Array.from({length:256},(_,i)=>{
    const c=i/255
    return c<=.04045?c/12.92:((c+.055)/1.055)**2.4
  })
  const light=(r,g,b)=>.2126*colors[r]+.7152*colors[g]+.0722*colors[b]
  const tone=s=>{
    need(/^#[a-f\d]{6}$/i.test(s),'请核对文字颜色 '+s)
    return light(...s.slice(1).match(/../g).map(c=>parseInt(c,16)))
  }
  const ratio=(a,b)=>(Math.max(a,b)+.05)/(Math.min(a,b)+.05)
  let stroked=0,direct=0
  const legible=(key,labels,w,h,bytes)=>{
    for(const [name,color,stroke,x,y,width,height] of labels){
      const ink=tone(color),message=key+' 的“'+name+'”对比度不足'
      if(stroke){
        need(ratio(ink,tone(stroke))>=4.5,message+'，请检查衬边')
        stroked++
        continue
      }
      // 边界框略去上下留白和左右字侧空隙。允许细网格和零星装饰点经过。
      let n=0,clear=0
      const right=Math.min(w,Math.ceil(x+width*.96)),bottom=Math.min(h,Math.ceil(y+height*.8))
      for(let b=Math.max(0,Math.floor(y+height*.23));b<bottom;b++){
        for(let a=Math.max(0,Math.floor(x+width*.04));a<right;a++){
          const i=(b*w+a)*4
          if(ratio(ink,light(bytes[i],bytes[i+1],bytes[i+2]))>=4.5)clear++
          n++
        }
      }
      need(n&&clear>=.8*n,message+'，清晰底色 '+clear+'/'+n)
      direct++
    }
  }
  const draw=async ([key,w,h,svg,labels])=>{
    const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}))
    const image=new Image()
    try{
      image.src=url
      await image.decode()
      canvas.width=w
      canvas.height=h
      ctx.drawImage(image,0,0,w,h)
      const bytes=ctx.getImageData(0,0,w,h).data
      legible(key,labels,w,h,bytes)
      const digest=await crypto.subtle.digest('SHA-256',bytes)
      const id=w+'×'+h+':'+Array.from(new Uint8Array(digest)).join('.')
      need(!seen.has(id),key+' 和 '+seen.get(id)+' 隐藏标题和文字后画面相同')
      seen.set(id,key)
    }finally{URL.revokeObjectURL(url)}
  }
  for(let i=0;i<images.length;i+=8)await Promise.all(images.slice(i,i+8).map(draw))
  need(seen.size===1808,'逐像素比对有遗漏')
  return {frames:seen.size,stroked,direct}
}"""

# 每一步都操作页面按钮，并比较最终可见图、旁白和无障碍信息。
STEPS = r"""()=>{
  const {need,one,act,pick}=pairQA
  const all=(box,s)=>Array.from(box.querySelectorAll(s))
  const tap=(box,key)=>{
    const e=box.querySelector('[data-act="'+key+'"]')
    need(e&&!e.disabled&&e.getClientRects().length,'不可用的按钮 '+key)
    e.click()
  }
  const shape=(root,stage,open,desc,expected)=>{
    const svg=root.querySelector('svg[data-study-view]'), group=root.closest('.study-plate')
    need(+svg.dataset.studyView===stage,'所选图层未显示')
    const active=group.querySelector('.study-steps [aria-current="step"]')
    need(active?.textContent===studyViews[stage],'所选图层标记失效')
    need(all(group,'.study-steps button').length===(open?4:2),'答前图层权限不正确')
    need(root.querySelector('.study-reading')?.textContent===desc,'读图说明与当前小问不符')
    need(svg.getAttribute('aria-label').includes(desc),'无障碍说明与图层不同步')
    const ref=document.createElement('template')
    ref.innerHTML=expected
    need(svg.innerHTML===ref.content.querySelector('svg[data-study-view]').innerHTML,'显示另一题的图')
    need(root.querySelector('.enlarge')?.getAttribute('aria-label').includes(studyViews[stage]),'放大按钮名称不符')
  }
  function measures(box){
    const parts=all(box,'.study-measure')
    for(const part of parts){
      need(!part.parentElement.closest('.study-measure,svg,math,.katex,.math-inline,.math-display'),'读数排版嵌套或进入公式')
      const rects=part.getClientRects()
      if(!rects.length)continue
      need(rects.length===1&&rects[0].left>=-1&&rects[0].right<=innerWidth+1,'读数与单位断开或越界 '+part.textContent)
    }
    return parts.map(el=>el.textContent)
  }
  function catalogue(open){
    jump('pairs/C')
    const field=$('pairSearch')
    for(const [value,expected] of [['合金钢',open],['海边同载荷',open],['冰刀刃的硬度',true]]){
      field.value=value
      field.dispatchEvent(new Event('input'))
      need(!!one('.pair-tile[data-act="go:pairs/C/C03-2"]')===expected,'检索范围与答题状态不符 '+value)
    }
    field.value=''
    field.dispatchEvent(new Event('input'))
  }
  function pairSweep(ids){
    for(const id of ids){
      const pair=comparisons[id],plate=comparisonPlates[id]
      jump('pairs/'+id[0]+'/'+id)
      const refs=all($('app'),'.pair-side .study-plate')
      if(id==='P01-1'){
        const words=measures($('app')),text=islandMath.source($('app'))
        need(['0.50 m','7,500 km','2,000 km'].every(v=>words.includes(v)),'小数、千位分隔或单位丢失')
        keepStudyMeasures($('app'))
        need(islandMath.source($('app'))===text&&measures($('app')).join('|')===words.join('|'),'重复排版改变原题')
      }
      const verify=(stage,open,modal=false)=>{
        const measured=measures(modal?$('modal'):$('app'))
        if(id==='P01-1'&&stage===1)need(['7 500 km','2 000 km'].every(v=>measured.includes(v)),'图注中的千位分组被拆开')
        if(id==='P13-2'&&!modal)need(measured.includes('6.6×10⁻³⁴ J·s'),'普朗克常量的单位被拆开')
        const group=modal?all($('modal'),'.compare-plates section'):refs
        need(group.length===2&&all($('app'),'svg[data-study-view]').length===2,'正文应仅挂载两张图')
        for(const [i,root] of group.entries()){
          need(root.dataset.duet===id&&+root.dataset.side===i,'题组或甲乙对应有误')
          shape(root,stage,open,plate.sides[i].notes[stage],pixelFigures.transform(comparisonArt[id](i,stage)))
        }
        const reading=stage<2?plate.question:stage===2?pairModelPrompts[id]:pair.rule
        need(one('.pair-heading p').textContent===reading,'正文问题与当前层错位')
        if(modal){
          const lens=one('#modal .pair-lens span')
          need(lens&&islandMath.source(lens)===reading,'对照窗口问题或辨析规则错位')
          need(one('#modal .pair-lens b').textContent===['读图问题','读图问题','建模追问','两题差在哪'][stage],'对照阅读目标错误')
          need(stage===3||!$('modal').textContent.includes(pair.rule),'对照窗口提前显示辨析小结')
          need(stage===2||!$('modal').textContent.includes(pairModelPrompts[id]),'追问未按图层收起')
          need($('modal').scrollWidth<=$('modal').clientWidth+1,'对照图横向溢出')
        }
        if(!open){
          need(!$('app').textContent.includes(pairModelPrompts[id]),'双答前出现建模追问')
          need(!$('choice2').childNodes.length,'双答前已挂载迁移题')
          need(!one('#app .study-contrast')&&$('pairLast').hidden&&!one('.pair-reveal > *'),'提前展示比较或解析')
          need(!one('#app [data-study-view="2"],#app [data-study-view="3"]'),'文档预埋推导')
          need(islandMath.source(one('.pair-heading h1')).includes(plate.neutral),'题名前置结论')
        }
      }
      verify(0,false)
      const order=all($('app'),'[data-forecast]').map(b=>b.dataset.forecast).join()
      tap(refs[1],'studyLayer:1')
      verify(1,false)
      pick(0,2)
      need(!pairSwitch(id,2)&&!comparePanel(id,3),'只答一题就能查看推导')
      act('pairCompare:'+id)
      verify(1,false,true)
      tap($('modal'),'compareLayer:0')
      verify(0,false,true)
      verify(0,false)
      need($('modal').contains(document.activeElement),'对照窗口失焦')
      closePop()
      need(one('#choice0 [aria-pressed="true"][data-forecast="2"]')&&
        order===all($('app'),'[data-forecast]').map(b=>b.dataset.forecast).join(),'切图后作答或选项顺序变了')
      pick(0,0);pick(1,1)
      verify(2,true)
      need(all($('app'),'.study-contrast dd').length===2,'少了甲乙的条件和模型')
      for(const [i,item] of all($('app'),'.study-contrast dd').entries()){
        const notes=plate.sides[i].notes
        need(item.textContent.includes(notes[1])&&item.textContent.includes(notes[2]),'对比小结错位')
      }
      act('pairCompare:'+id)
      verify(2,true,true)
      tap($('modal'),'compareLayer:1')
      verify(1,true,true)
      tap($('modal'),'compareLayer:3')
      verify(3,true,true)
      verify(3,true)
      closePop()
      tap(refs[0],'studyLayer:0');verify(0,true)
      pick(2,0)
      need(db.pairs[id].best===2,'图解干扰计分')
      if(id==='C03-2'){
        catalogue(true)
        jump('pairs/C/C03-2')
      }
      act('restartPair:'+id)
      need(one('.pair-heading p').textContent===plate.question,'重做时未恢复读图问题')
      need(!one('#app .study-contrast')&&!one('#app [data-study-view="3"]')&&!pairStudyOpen(id),'重做未重新锁定')
      if(id==='C03-2')catalogue(false)
    }
  }
  const write=value=>{
    $('answer').value=String(value)
    $('answer').dispatchEvent(new Event('input',{bubbles:true}))
  }
  // 直接读取展示的数值和单位，特别检查题设要求保留的末尾零。
  function checkNumber(q,node){
    if(q.type!=='number')return
    const number=q.rounding?q.ans.toFixed(q.decimals):String(q.ans)
    const expected=number+(q.unit?' '+q.unit:'')
    need(node?.textContent===expected,q.key+' 参考数值、精度或单位不符，应为 '+expected)
    if(q.key==='C07a_2')need(expected==='7.50 g/cm³','晶胞密度应保留两位小数')
  }
  function caseSweep(ids){
    for(const id of ids){
      const file=caseFiles[id],plate=casePlates[id]
      jump('cases/'+file.sub+'/'+id)
      if(liveCase.r.mode!=='coach')act('caseMode:coach')
      const view=(stage,open,modal=false)=>{
        const {r}=liveCase,i=r.pos
        const measured=measures(modal?$('modal'):$('app'))
        if(id==='P04a'&&i===1&&stage===3)need(measured.includes('6 000 m/s')&&measured.includes('3.6 × 10¹⁴ m³/s²'),'引力参数或千位分组被拆开')
        if(id==='P05b'&&i===1&&stage===1)need(measured.includes('2.0×10⁷ C/kg'),'比荷单位被拆开')
        const box=modal?$('modal'):$('caseRef')
        const root=box.querySelector('.study-plate')
        need(all($('app'),'svg[data-study-view]').length===1,'综合题正文应只挂载一张图')
        need(root.dataset.part===file.tasks[i].key,'小问编号未更新')
        shape(root,stage,open,stage?plate.parts[i][stage-1]:plate.name,caseImage(file,i,stage))
        if(r.status!=='done'){
          need(!$('app').textContent.includes(caseTrail(file)),id+' 提前显示整题串讲')
          need(!$('app').textContent.includes(caseModelPrompts[id]),id+' 提前显示四问建模追问')
          const recall=all($('caseRef'),'.case-recall p>b')
          need(recall.length===i&&recall.every((el,j)=>el.textContent===(caseStudyOpen(r,j)?caseThreads[file.code][j]:caseSteps[j])),
            id+' 回看小标题与核对状态不符')
        }
        if(!open)need(!one('#app .case-proof')&&!one('#app [data-study-view="3"]'),'综合题提前显示推导')
      }
      if(id==='C07a'){
        const r=structuredClone(liveCase.r),q=file.tasks[2]
        r.pos=3;r.checked=7;r.draft[q.key]='7.51'
        const recall=caseBacklog(file,r)
        need(recall.includes('7.51 g/cm³')&&recall.includes('7.50 g/cm³'),'回看未区分错答和参考值')
        for(const v of ['7.5','7.50']){
          r.draft[q.key]=v
          need(caseResponse(q,r)===v+' g/cm³'&&partScore(q,r)===3,'参考位数改写了作答或改变了评分')
        }
      }
      const print=(done)=>{
        act('printCase')
        const m=$('modal')
        need(all(m,'.case-print [data-study-view]').length===1&&!m.querySelector('.sheet-answers'),'练习纸预含答案')
        need(!!$('includeKey')===done,'解析附页权限错误')
        need(m.querySelector('.case-print h2').textContent===caseReadingTitle(file),'打印题名和页面不一致')
        if(file.code==='C05'){
          const prompts=file.tasks.slice(1).map(q=>q.text).join('')
          need(!/从右室|迁入|浓度的增加量/.test(prompts)&&prompts.includes('通过交换膜'),'纸笔后问预告了第一问方向')
        }
        if(file.code==='C09')need(!/水的摩尔质量|一分之差/.test(m.textContent),'纸笔题设预告了缩合产物或连接次数')
        if(done){
          $('includeKey').click()
          const rows=all(m,'.sheet-solution')
          need(rows.length===4,'解析附页缺问')
          rows.forEach((row,j)=>checkNumber(file.tasks[j],row.querySelector('.sheet-answer')))
          rows.forEach((row,j)=>need(row.querySelector('[data-study-view="3"]').getAttribute('aria-label')
            .includes(plate.parts[j][2]),'附图和答案错位'))
        }
        closePop()
      }
      view(0,false);print(false)
      const title=caseReadingTitle(file)
      need(one('.case-title h1').textContent===title&&document.title.startsWith(title),id+' 标题不同步')
      need(!/恰好|极性不同|读数偏高/.test(title),id+' 标题暗示结论')
      act('caseGo:2')
      if(file.code==='C09'){
        act('caseClue')
        const ref=$('caseRef').textContent
        need(!/脱水|脱去的水|水的摩尔质量|18 g|H₂O/.test(ref),'第三问图中泄露第一问')
        need(ref.includes('相对原子质量')&&!one('.case-hint').textContent.includes('水'),'第三问漏给原子质量或提示泄露第一问')
      }
      if(file.code==='P05'){
        act('caseGo:1');act('caseClue')
        need(!/qU|正功|负功/.test(one('.case-hint').textContent),'加速区提示预告功的符号')
        act('caseGo:2')
      }
      if(file.code==='C05'||file.code==='C07'){
        for(const j of [2,3]){
          act('caseGo:'+j);act('caseClue')
          const pending=$('caseQuestion').textContent+$('caseRef').textContent
          if(file.code==='C05')need(!/迁入|从右室|浓度的增加量/.test(pending),'后问预告离子迁移方向')
          if(file.code==='C07')need(!/CaTiO|FeO/.test(pending),'后问预告理想晶胞的组成')
        }
        act('caseGo:2')
      }
      write(file.tasks[2].ans);act('caseLock')
      view(1,false)
      need(!islandMath.source($('caseReply')).includes(file.tasks[2].solution),'乱序核对泄露前问')
      act('caseGo:3');write('保留自己的推导');act('caseLock')
      need($('modal').open&&!one('#app .rubric'),'评分点泄露前问')
      tap($('modal'),'caseEdit:0')
      need(liveCase.r.pos===0,'没有返回待答小问')
      one('#caseQuestion [data-forecast="0"]').click()
      tap($('caseRef'),'studyLayer:1');view(1,false)
      act('caseLock');view(2,true)
      act('caseGo:1')
      write(file.tasks[1].ans)
      const input=$('answer'),v=input.value
      act('casePeek');tap($('modal'),'studyLayer:0')
      view(0,false,true);view(0,false)
      closePop()
      need($('answer')===input&&input.value===v,'切换材料导致输入丢失')
      act('caseLock');view(2,true)
      act('caseNext')
      need(liveCase.r.pos===3&&$('answer').value==='保留自己的推导','末问草稿未保留')
      act('caseLock')
      need(liveCase.r.status==='mark'&&one('.rubric'),'末问自评不可用')
      view(1,false)
      for(const e of all($('app'),'[name=point]'))e.click()
      act('caseConfirmMark')
      need(liveCase.r.status==='done'&&caseScore(file,liveCase.r)===12,'分步练计分异常')
      for(let i=0;i<4;i++){
        act('caseGo:'+i)
        checkNumber(file.tasks[i],one('#caseReply .case-result b'))
        for(const k of [0,1,2,3]){
          tap($('caseRef'),'studyLayer:'+k);view(k,true)
        }
        act('caseGo:'+((i+1)%4));act('caseGo:'+i)
        view(3,true)
      }
      print(true)
      act('caseTrace')
      const modal=$('modal')
      need(modal.open&&one('#modal .trace-grid').dataset.stage==='2','四问连看应先呈现模型')
      for(const k of [2,3,1,2]){
        tap(modal,'traceLayer:'+k)
        const cards=all(modal,'.trace-grid section')
        const reading=one('#modal .trace-reading span')
        need(reading?.textContent===[null,plate.name,caseModelPrompts[id],caseTrail(file)][k],'四问串讲与当前图层不符')
        need(one('#modal .trace-reading b').textContent===['','共用条件','建模追问','串起四问'][k],'四问图解阅读目标错误')
        need(k===3||!modal.textContent.includes(caseTrail(file)),'四问连看提前显示串讲')
        need(k===2||!modal.textContent.includes(caseModelPrompts[id]),'切层未收起四问追问')
        need(cards.length===4&&modal.scrollWidth<=modal.clientWidth+1,'四问连看溢出或未全部挂载')
        measures(modal)
        cards.forEach((card,j)=>shapeTrace(card,j,k))
      }
      function shapeTrace(card,j,k){
        need(card.querySelector('.study-reading').textContent===plate.parts[j][k-1]&&
          +card.querySelector('svg[data-study-view]').dataset.studyView===k&&
          card.querySelector('.enlarge')?.getAttribute('aria-label').includes('第 '+(j+1)+' 问'+studyViews[k]),'四问连看图层或文字错位')
      }
      tap(modal,'traceRead:2')
      need(!modal.open&&liveCase.r.pos===2,'四问连看跳转失败')
      view(2,true)
      act('caseAgain');tap($('modal'),'resetCase:exam')
      for(let i=0;i<4;i++){
        if(i)act('caseGo:'+i)
        view(i?1:0,false)
        if(i)write(i===3?'新的解题过程':file.tasks[i].ans)
        else one('#caseQuestion [data-forecast="0"]').click()
        need(!$('caseReply')&&!one('#app .rubric'),'独立练提前给出答案')
      }
      print(false);act('caseSubmit');tap($('modal'),'caseFinish')
      view(1,false)
      one('#app [name=point]').click()
      act('caseConfirmMark');view(2,true)
      need(caseScore(file,liveCase.r)===9&&validCases({[id]:liveCase.r}),'独立练评分或备份异常')
    }
  }
  window.studyQA={pairSweep,caseSweep}
}"""


# 从绘制好的轨迹、分数坐标、积分轮廓和读数反算，避免仅仅检查说明文字。
SCIENCE = '(' + Path(__file__).with_name('study_evidence.js').read_text(encoding='utf-8') + ')'


def gestures(page):
    """用多点触控、鼠标和键盘实测缩放、平移及分层笔迹。"""
    js = page.evaluate
    modal = page.locator('#modal')
    sheet = page.locator('#paperSheet')
    marks = page.locator('#paperSheet > svg:last-child path')

    def act(key, root=page):
        root.locator('[data-act="' + key + '"]:visible').first.click()

    def tool(name):
        modal.locator('[data-tool="' + name + '"]').click()

    def zoom():
        return int(page.locator('#zoomText').inner_text().strip('%'))

    js("db.traveler.season='night';jump('pairs/C/C15-2')")
    right = page.locator('#choice1')
    assert right.locator('[data-act="sites:2"]').inner_text() == '面内'
    act('sites:2', right)
    act('studyLayer:1', right)
    assert right.locator('[data-site="2"][opacity="1"]').count() == 12
    assert right.locator('[data-site="0"][opacity=".11"]').count() == 8
    act('pairCompare:C15-2')
    assert modal.locator('[data-side="1"] [data-act="sites:2"][aria-pressed="true"]').count()
    act('inspect', modal.locator('[data-side="1"]'))
    assert '乙题' in page.locator('#modalTitle').inner_text()
    assert '面内' in modal.locator('.study-zoom-reading').inner_text()
    assert modal.locator('#paperSheet [data-site="2"][opacity="1"]').count() == 12
    assert zoom() == 100
    sheet.dblclick()
    assert zoom() == 200
    page.keyboard.press('=')
    assert zoom() == 250
    page.keyboard.press('-')
    assert zoom() == 200
    page.keyboard.press('0')
    assert zoom() == 100
    # 指尖起点和终点都落在图内，缩放比例只由两个触点之间的距离决定。
    client = page.context.new_cdp_session(page)
    rect = sheet.bounding_box()
    x = rect['x'] + rect['width'] * .5
    y = rect['y'] + rect['height'] * .5

    def touch(event, points):
        client.send('Input.dispatchTouchEvent', {
            'type': 'touch' + event,
            'touchPoints': [{'x': px, 'y': py, 'id': i + 1} for i, (px, py) in enumerate(points)]
        })

    touch('Start', [(x - 32, y), (x + 32, y)])
    for radius in (38, 50, 64):
        touch('Move', [(x - radius, y), (x + radius, y)])
    touch('End', [])
    assert 196 <= zoom() <= 204, zoom()
    assert marks.count() == 0
    first = js("$('paperScroll').scrollLeft")
    touch('Start', [(x, y)])
    touch('Move', [(x - 42, y)])
    touch('End', [])
    assert js("$('paperScroll').scrollLeft") > first + 25
    tool('fit')
    tool('ink1')
    touch('Start', [(x - 28, y - 9)])
    touch('Move', [(x + 30, y + 9)])
    touch('End', [])
    assert marks.count() == 1
    assert marks.first.get_attribute('stroke') == '#1b64b1'
    tool('undo')
    assert marks.count() == 0
    tool('redo')
    assert marks.count() == 1
    tool('grid')
    assert marks.count() == 0 and not modal.locator('.study-zoom-reading').is_visible()
    sheet.click(position={'x': 60, 'y': 54})
    assert marks.count() == 1
    modal.locator('.sheet-tip .btn').click()
    assert modal.locator('.study-compare').count() == 1
    act('inspect', modal.locator('[data-side="0"]'))
    assert marks.count() == 0
    modal.locator('.sheet-tip .btn').click()
    act('compareLayer:0', modal)
    act('inspect', modal.locator('[data-side="1"]'))
    assert marks.count() == 0
    tool('grid')
    assert marks.count() == 1
    modal.locator('.sheet-tip .btn').click()
    act('compareLayer:1', modal)
    act('close', modal)
    act('inspect', right)
    assert marks.count() == 1
    act('close', modal)
    js("jump('cases/C/C07a')")
    if js("liveCase.r.status==='done'"):
        act('caseAgain')
        act('resetCase:coach', modal)
    act('casePeek')
    act('sites:1', modal)
    act('studyLayer:1', modal)
    assert modal.locator('[data-site="1"][opacity="1"]').count() == 12
    act('inspect', modal)
    tool('ink2')
    sheet.click(position={'x': 42, 'y': 32})
    modal.locator('.sheet-tip .btn').click()
    assert modal.locator('.case-peek-ref').count() == 1
    act('close', modal)
    ref = page.locator('#caseRef')
    act('studyLayer:0', ref)
    act('inspect', ref)
    assert marks.count() == 0
    tool('ink0')
    sheet.click(position={'x': 134, 'y': 65})
    act('close', modal)
    page.locator('#caseQuestion [data-forecast="0"]').click()
    act('caseLock')
    act('caseProof')
    assert modal.locator('[data-study-view="3"]').count() == 1
    act('inspect', modal)
    assert marks.count() == 0
    tool('ink1')
    sheet.click(position={'x': 114, 'y': 65})
    act('close', modal)
    assert js("""()=>{
      const r=liveCase.r,key=liveCase.file.tasks[0].key, sheet=r.scratch[key]
      if(!validCases({C07a:r})||sheet.views[0].length!==1||sheet.views[3].length!==1||sheet.figure.length!==1)return false
      for(const views of [[], null, {1:[]}, {4:[]}, {0:[[3,[0,0]]]}, {2:[[0,[-1,0]]]}, {3:[[0,[1]]]}]){
        if(validCases({C07a:{...r,scratch:{[key]:{...sheet,views}}}}))return false
      }
      return true
    }""")
    page.reload()
    js("document.fonts.ready")
    for stage, count in ((0, 1), (1, 1), (2, 0), (3, 1)):
        act('studyLayer:' + str(stage), ref)
        act('inspect', ref)
        assert marks.count() == count, stage
        act('close', modal)
    for w, h in [(320, 650), (740, 360), (1040, 770), (1440, 880)]:
        page.set_viewport_size({'width': w, 'height': h})
        act('inspect', ref)
        assert js("""()=>{
          const m=$('modal'), box=m.getBoundingClientRect(), scroll=$('paperScroll')
          return m.scrollWidth<=m.clientWidth+1&&box.left>=0&&box.right<=innerWidth+1&&
            scroll.scrollWidth<=scroll.clientWidth+2&&$('paperSheet').clientWidth>220
        }"""), (w, h)
        act('close', modal)
    # 连看中标注第三问，不得写入当前停留的第一问。原有层、焦点、滚动位置应原样恢复。
    page.set_viewport_size({'width': 360, 'height': 728})
    js("jump('cases/C/C07b')")
    assert js("liveCase.r.status==='done'")
    act('caseGo:0')
    act('caseTrace')
    act('traceLayer:2', modal)
    for j, close in [(2, 'Escape'), (3, 'button'), (2, 'bar')]:
        card = modal.locator('[data-trace-part="' + str(j) + '"]')
        enlarge = card.locator('.enlarge')
        enlarge.evaluate("b=>b.scrollIntoView({block:'center'})")
        before = js("$('modal').scrollTop")
        enlarge.click()
        assert '第 ' + str(j + 1) + ' 问 · 模型图' == page.locator('#modalTitle').inner_text()
        assert js("liveCase.r.pos===0")
        assert marks.count() == (1 if close == 'bar' else 0)
        if close == 'Escape':
            tool('ink1')
            sheet.click(position={'x': 110, 'y': 53})
            assert marks.count() == 1
            page.keyboard.press('Escape')
        else:
            modal.locator('.sheet-tip .btn' if close == 'button' else '.modalbar .ico').click()
        assert modal.locator('.trace-grid[data-stage="2"]').count() == 1
        assert abs(js("$('modal').scrollTop") - before) <= 2
        assert enlarge.evaluate("b=>document.activeElement===b")
    act('traceRead:2', modal)
    act('inspect', ref)
    assert marks.count() == 1
    act('close', modal)
    act('caseGo:0')
    act('studyLayer:2', ref)
    act('inspect', ref)
    assert marks.count() == 0
    act('close', modal)
    client.detach()


def run(browser, url, pixels=False):
    page = browser.new_page(viewport={'width': 375, 'height': 820}, has_touch=True, reduced_motion='reduce')
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('response', lambda r: errors.append((r.status, r.url)) if r.status >= 400 else None)
    if url == BASE:
        page.route(BASE + '**', local)
    page.goto(url, timeout=90000)
    page.set_default_timeout(8000)
    js = page.evaluate
    js('document.fonts.ready')
    js(INSTALL)
    js(STEPS)
    if pixels:
        js('window.studyPixelSources=[]')
    summary = js(INVENTORY)
    if pixels:
        result = js(PIXELS)
        assert result['stroked'] + result['direct'] == summary['labels']
        print('无字图体逐像素比对通过，共', result['frames'], '幅。', flush=True)
        print('标注对比度检查通过。描边', result['stroked'], '处，直接取底图颜色', result['direct'], '处。', flush=True)
    print('独立画面', summary['count'], '个，标签', summary['labels'], '处，最小字号',
          summary['smallest'], '，单幅构造第 95 百分位', summary['p95'], '毫秒，最大节点数', summary['nodes'], flush=True)
    evidence = js(SCIENCE)
    assert set(evidence['files']) == set(summary['items']), '综合题专项范围不足'
    assert set(evidence['groups']) == set(summary['ids']), '对读复核题组不全'
    sides = {f'{key}/{i}' for key in summary['ids'] for i in (1, 2)}
    parts = {f'{key}/{i}' for key in summary['items'] for i in (1, 2, 3, 4)}
    assert set(evidence['sides']) == sides, '未覆盖的对读题 ' + str(sides - set(evidence['sides']))
    assert set(evidence['parts']) == parts, '未覆盖的综合题小问 ' + str(parts - set(evidence['parts']))
    print('图中关键关系复核通过。对读', len(sides), '题，综合题', len(parts), '问。', flush=True)
    print('对读题号', ' '.join(evidence['sides']), flush=True)
    print('综合题小问', ' '.join(evidence['parts']), flush=True)
    for key, method in [('ids', 'pairSweep'), ('items', 'caseSweep')]:
        ids = summary[key]
        for offset in range(0, len(ids), 6):
            js('ids=>studyQA.' + method + '(ids)', ids[offset:offset + 6])
        print(len(ids), '组对读通过。' if key == 'ids' else '道综合题的分步练、独立练和打印附图通过。', flush=True)
    print('建模追问逐层核对通过，共', summary['prompts'], '条。', flush=True)
    gestures(page)
    print('通过双指缩放、双击、键盘、移动、分层笔迹、页面恢复和异常备份校验。', flush=True)
    assert not errors, errors[:5]
    page.close()


if __name__ == '__main__':
    with sync_playwright() as playwright:
        chromium = playwright.chromium.launch(executable_path=os.getenv('CHROMIUM', '/usr/bin/chromium'))
        try:
            url = next((arg for arg in sys.argv[1:] if not arg.startswith('--')), BASE)
            run(chromium, url, '--pixels' in sys.argv)
        finally:
            chromium.close()
