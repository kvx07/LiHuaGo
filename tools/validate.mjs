import { readFileSync } from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
const base = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../docs')
const read = (file) => readFileSync(path.join(base, file), 'utf8')
const files = [...read('index.html').matchAll(/<script src="(.*?)"/g)].map((m) => m[1])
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
