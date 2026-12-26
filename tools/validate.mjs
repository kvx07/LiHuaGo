import { readFileSync } from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
const base = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../docs')
const read = (file) => readFileSync(path.join(base, file), 'utf8')
const files = [...read('dev.html').matchAll(/<script src="(.*?)"/g)].map((m) => m[1])
const sandbox = {
  console,
  localStorage: {
    getItem() {
      return null
    },
  },
  assert,
}
const env = vm.createContext(sandbox)
for (const file of files) {
  const script = new vm.Script(read(file), { filename: file })
  if (file === 'core.js' || file.startsWith('data/')) script.runInContext(env)
}
vm.runInContext(
  `
const stems=new Set()
const lessons=new Set()
const counts={pick:0,written:0,number:0}
for(const [code,ch] of Object.entries(chapters)){
 assert(ch.list.length>0,code+' empty')
 assert(ch.list.some(s=>s.qs.some(q=>q.type==='written')),code+' no subjective question')
}
for(const s of skills){
 const name=s.code+s.name
 assert(!lessons.has(name),name)
 lessons.add(name)
 assert([1,2,3].includes(s.priority))
 assert([s.name,s.why,s.lead,s.rule,s.trap].every(v=>typeof v==='string'&&v.trim()),name)
 assert(s.transfer&&s.qs.length===4,name)
 for(const [i,q] of [...s.qs,s.transfer].entries()){
   assert.equal(i,q.level)
   assert.equal(q,questions[q.key])
   assert([q.text,q.hint,q.solution].every(x=>typeof x==='string'&&x.trim()),name)
   assert(!stems.has(q.text),'duplicate '+q.text)
   stems.add(q.text)
   counts[q.type]++
   if(q.type==='written'){
     assert(q.ans.points.length>=2&&q.ans.points.every(x=>x.trim()),q.key)
     assert(grade(q,q.ans.points.map((_,i)=>i)))
     assert(!grade(q,[0]))
   }else if(q.type==='number'){
     assert(Number.isFinite(q.ans))
     assert(grade(q,String(q.ans)))
     assert(!grade(q,''))
     assert(!grade(q,'abc'))
     assert(!grade(q,q.ans===0?'1':String(-q.ans)))
   }else{
     assert([3,4].includes(q.ans.length)&&new Set(q.ans).size===q.ans.length&&q.ans.every(t=>t.trim()),q.key)
     assert(q.ans.every((a,i)=>grade(q,i)===(i===0)))
   }
 }
}
assert.equal(experimentsList.length,39)
assert(experimentsList.every(([id,...content])=>chapters[id]&&content.length===4&&content.every(v=>v.trim())))
for(const sub of ['P','C']){
 db.subject=sub
 const list=subSkills()
 console.log(sub,mainlineCount(list),list.length,'skills',subQuestions().length,'questions',experimentsList.filter(v=>v[0][0]===sub).length,'experiments')
}
function mainlineCount(list){return 'main '+new Set(list.filter(mainline).map(s=>s.code)).size+' chapters,'+list.filter(mainline).length+' skills,'}
console.log('Total',Object.keys(questions).length,counts)
`,
  env
)

// Validate full papers and every association independently from the rendered UI.
vm.runInContext(
  `
indexExams()
const paperSet=new Set(), questionSet=new Set(), statements=new Set()
const pairedItems=new Set(), twinPrompts=new Set()
for(const skill of skills){
 const group=comparisons[skill.id]
 assert(group?.s===skill && group.tasks.length===3 && group.title && group.rule, skill.id+' missing comparison')
 for(const [i,t] of group.tasks.entries()) {
  assert(!twinPrompts.has(t.prompt) && !stems.has(t.prompt),skill.id+' duplicate comparison')
  twinPrompts.add(t.prompt)
  if(i===2){assert(!t.item);continue}
  assert(t.item && t.item.ids.includes(skill.id) && !pairedItems.has(t.item.key), skill.id+' duplicate comparison source')
  pairedItems.add(t.item.key)
 }
}
console.log('Comparisons',Object.keys(comparisons).length,'pairs,',pairedItems.size,'sources,',twinPrompts.size,'tasks')
const textOK=t=>typeof t==='string' && t.trim().length>0
const classroomPrompts=new Set(), examples=new Set(), intros=new Set()
let lessonTerms=0
function classCheck(s,n) {
 const c=n.classroom
 const pair=x=>Array.isArray(x)&&x.length===2&&x.every(textOK)
 const tag=s.id+' classroom '
 assert(c && [c.scene,c.headline].every(textOK) && !intros.has(c.scene),tag+'opening')
 intros.add(c.scene)
 assert(c.concepts.length>=3 && c.concepts.length<=4 && c.concepts.every(pair),tag+'concepts')
 assert(new Set(c.concepts.map(x=>x[0])).size===c.concepts.length,tag+'term headings')
 assert(Number.isInteger(c.figureAfter) && c.figureAfter>=1 && c.figureAfter<=c.concepts.length,tag+'diagram anchor')
 lessonTerms+=c.concepts.length
 assert(pair(c.board),tag+'board')
 assert(c.steps.length===3 && c.steps.every(pair) && new Set(c.steps.flat()).size===6,tag+'worked example')
 assert(!examples.has(n.example),tag+'reused stem')
 examples.add(n.example)
 const [task,right,wrong,why,place]=c.quiz
 assert(c.quiz.length===5 && c.quiz.every(textOK) && right!==wrong && task!==why,tag+'check')
 assert(['板书','例题'].includes(place) || c.concepts.some(([title])=>title===place),tag+'incorrect feedback target')
 assert(!classroomPrompts.has(task) && task!==n.example && task!==n.recall,tag+'repeated check')
 classroomPrompts.add(task)
 assert([...s.qs,s.transfer].every(q=>q.text!==task && q.text!==n.example),tag+'copied assessment')
}
for(const s of skills){
 const n=notes[s.id], a=topicStats[s.id]
 assert(n && n.steps.length===3 && [n.question,...n.steps,n.example,n.solution,n.recall,n.check].every(textOK),s.id+' missing lesson')
 classCheck(s,n)
 assert(a.items.length || fieldExamples.some(q=>q.ids.includes(s.id)), s.id+' no real example')
}
console.log('Classroom',intros.size,'lessons,',lessonTerms,'concepts,',examples.size,'worked examples and',classroomPrompts.size,'formative checks')
for(const p of [...papers,...fieldExamples.map(it=>it.p)]){
 assert(p.year>=2022 && p.year<=2026 && Number.isInteger(p.year),p.id)
 assert(subjects[p.sub] && /^https:\\/\\//.test(p.url) && textOK(p.source),p.id)
 assert(!paperSet.has(p.id),'duplicate paper '+p.id)
 if(!p.extra) {
   paperSet.add(p.id)
   assert(p.items.length>=(p.sub==='P'&&p.region==='上海'&&p.year>=2024?6:10) && Math.abs(p.items.reduce((t,q)=>t+q.points*q.weight,0)-100)<1e-7,p.id+' total')
   assert([0,2].includes(p.items.filter(it=>it.weight===0.5).length),p.id+' invalid option count')
   assert(p.items.every((it,i)=>it.num===i+1),p.id+' numbering')
 }
 for (const it of p.items){
   const key=it.key
   const letters=answerLetters(it), format=choiceFormat(it)
   if(letters){
     assert(/^A?B?C?D?$/.test(letters) && !p.extra && it.method.includes(letters),key+' 选择题答案')
     assert(format!=='单选'||letters.length===1,key+' 单选题答案')
     assert(format!=='多选'||letters.length>1,key+' 多选题答案')
   }
   if(p.sub==='P'){
     const pdf=studentBooklet(it)
     assert(pdf&&pdf.page>0&&pdf.last>=pdf.page&&pdf.url.endsWith('#page='+pdf.page),key+' student edition')
     assert(fixedSource(it).includes('.tex#L'),key+' source')
   }
   if(p.sub==='C'){
     const source=chemistrySource(it)
     assert(source&&source.url.startsWith('https://')&&source.full.includes('__p')&&source.page>=1,key+' 化学题图')
     const fileNo=({'C2023-上海-22':26,'C2023-上海-23':32,'C2023-上海-24':38})[key]||it.num
     assert(!source.hasCrop||source.url.endsWith('__q'+fileNo+'.webp'),key+' 题图编号')
     assert(!source.prior || source.context&&source.prior<it.num,key+' 材料出处')
     if(source.choice)assert(it.method.includes(source.choice), key+' 选项与速解不一致')
     const found=it.method.match(/选 *([A-D]+)。$/)
     if(found)assert.equal(found[1],source.choice,key)
     if(p.extra)assert(!answerLetters(it),key+' 补充题不评分')
   }
   assert(Number.isInteger(it.num)&&it.num>0 && (it.points>0 || (p.extra && it.points===null)) && [1,2,3].includes(it.level),key)
   assert(textOK(it.task) && textOK(it.method) && it.method.length>=14,key+' incomplete')
   const cue=paperCues[key]
   assert(textOK(cue) && cue!==it.task && cue!==it.method && cue===cue.trim(),key+' first move')
   assert(!/(?:正确选项|故选|答案[是为]|[应故]选择? *[ABCD]|[ABCD] *项?[正确错误]{2}|[。；] *选 *[ABCD])/.test(cue),key+' answer in prompt')
   assert(it.ids.length && new Set(it.ids).size===it.ids.length && it.ids.every(id=>bySkill[id].sub===p.sub),key)
   assert(!questionSet.has(key) && !statements.has(it.task),key+' duplicate')
   questionSet.add(key)
   statements.add(it.task)
 }
}
assert.equal(Object.keys(paperCues).length,questionSet.size,'unused paper cues')
assert.equal(new Set(Object.values(paperCues)).size,questionSet.size,'duplicate first move')
for(const [id,table] of Object.entries(chemistryLedger)){
 table.forEach((row,i)=>{if(row)assert(questionSet.has(id+'-'+i),id+'-'+i+' 未引用的化学图源')})
}
for(const sub of ['P','C']){
 const sample=papers.filter(p=>p.sub===sub)
 assert.equal(new Set(sample.map(p=>p.year)).size,5)
 const rows=examStats(sub)
 assert(Math.abs(rows.reduce((t,r)=>t+r.points,0)-sample.length*100)<1e-7,'points counted twice')
 for(const a of rows){
   assert.equal(a.hits,new Set(a.items.map(it=>it.p.id)).size)
   assert.equal(a.items.length,sample.flatMap(p=>p.items).filter(it=>it.ids.includes(a.s.id)).length)
   assert(a.hits<=a.total && a.score>=0 && a.score<=100 && a.level<=3,a.s.id)
 }
 const items=sample.flatMap(p=>p.items)
 console.log(sub,sample.length,'complete papers:',items.length,'questions,',items.filter(it=>it.split).length,'equal allocations,',fieldExamples.filter(it=>it.p.sub===sub).length,'supplemental')
}
console.log('Verified', Object.keys(notes).length, 'lessons and', questionSet.size,'exam items')
`,
  env
)
