'use strict'
  // A small apparatus has an integer selector for each independent variable.
  // The topic supplies the model, artwork, readouts and a test of the goal.
  // A pinned reading remains available for a controlled comparison.
  function harborWorkshop(spec){
    const {controls,goal,picture,meters,check,pass,hints=[],submit='检验方案'}=spec
    const initial=()=>controls.map(c=>c.start??0)
    const valid=v=>Array.isArray(v)&&v.length===controls.length&&
      controls.every(({labels},i)=>Number.isInteger(v[i])&&v[i]>=0&&v[i]<labels.length)
    const label=(v,j)=>controls[j].labels[v[j]]
    const button=(key,caption,cls='',extra='')=>
       `<button type="button" class="${cls}" data-station="${key}" ${extra}>${caption}</button>`
    function mount(root,ctx){
      const saved=ctx.saved||{}
      const read=v=>meters?meters(v).map(([name,amount])=>[String(name),String(amount)]):[]
      let v=valid(saved.v)?saved.v.slice():initial()
      let pinned=valid(saved.pinned)?saved.pinned.slice():null
      let level=Number.isInteger(saved.level)&&saved.level>=0&&saved.level<=hints.length?saved.level:0
      let done=!!(ctx.done&&saved.done&&check(v)===true),response=done?true:null
      function persist(){
        ctx.save({v,pinned,level,done})
      }
      function rows(entries,old){
        if(!entries.length)return ''
        return `<dl class="station-meters${entries.length===1?' single':''}">
          ${entries.map(([name,value],i)=>{
            const from=old?.[i]?.[0]===name?old[i][1]:null
            return `<div><dt>${esc(name)}</dt>
            <dd>${from!=null&&from!==value?`<small>${esc(from)} ${icon('arrow',12)}</small>`:''}${esc(value)}</dd></div>`
          }).join('')}
        </dl>`
      }
      root.innerHTML=`<div class="station-grid">
        <div class="station-art">
          <div data-tile="art"></div>
          <div data-tile="meters" aria-live="polite" aria-atomic="true"></div>
          <div class="station-bookmarks">
            ${button('pin',icon('pin',15)+'<span>固定读数</span>','text','aria-pressed="false"')}
            ${button('reset',icon('undo',15)+'恢复初始','text')}
          </div>
          <div data-tile="baseline"></div>
        </div>
        <div class="station-board">
          <h3>${esc(goal)}</h3>
          <div class="station-slots">
            ${controls.map(({name,labels},i)=>`<fieldset><legend>${esc(name)}</legend>
              <div data-axis="${i}">${labels.map((value,j)=>button('set.'+i+'.'+j,esc(value),'','aria-pressed="false"')).join('')}</div></fieldset>`).join('')}
          </div>
          <div class="station-submit">
             ${button('test',esc(submit),'btn primary')}
             ${hints.length?button('cue',icon('bulb',16)+'<span></span>','text'):''}
          </div>
          <div data-tile="result" role="status"></div>
          <div data-tile="hints"></div>
        </div>
      </div>`
      const tile=k=>root.querySelector(`[data-tile="${k}"]`)
      const el=k=>root.querySelector(`[data-station="${k}"]`)
      function feedback(){
        const good=typeof pass==='function'?()=>pass(v):()=>pass
        tile('result').innerHTML=response==null?'':`<div class="quest-feedback ${done?'success':'rethink'}">
           <b>${icon(done?'check':'eye',17)}${done?'方案可行':'再看一次现象'}</b>
           <p>${esc(done?good():response)}</p></div>`
        if(hints.length){
          el('cue').lastElementChild.textContent=`提示 ${level}/${hints.length}`
          el('cue').disabled=level===hints.length||done
          tile('hints').innerHTML=level&&!done?`<div class="quest-hints" role="status">${hints.slice(0,level).map((t,i)=>`<p><b>${i+1}</b>${esc(t)}</p>`).join('')}</div>`:''
        }
        el('test').disabled=done
      }
      function display(){
        for(const [a,c] of controls.entries()){
          for(let j=0;j<c.labels.length;j++)el('set.'+a+'.'+j).setAttribute('aria-pressed',String(v[a]===j))
        }
        tile('art').innerHTML=figureFrame(picture(v,done),'放大装置与读数')
        const current=read(v)
        tile('meters').innerHTML=rows(current,pinned&&read(pinned))
        el('pin').lastElementChild.textContent=pinned?'取消对照':current.length?'固定读数':'记下设置'
        el('pin').setAttribute('aria-pressed',String(!!pinned))
        if(pinned){
          const changed=v.filter((value,j)=>value!==pinned[j]).length
          tile('baseline').innerHTML=`<div class="station-diff"><div>
            <b>对照组</b>${changed?'　改变了 '+changed+' 项':'　再改变一项观察差异'}</div>
            ${controls.map(({name},i)=>`<span class="${pinned[i]===v[i]?'':'changed'}">${esc(name)}　${esc(label(pinned,i))}</span>`).join('')}
            ${button('back','用这组设置'+icon('undo',14),'text')}</div>`
        }else tile('baseline').innerHTML=''
        feedback()
      }
      function handle(event){
        const control=event.target.closest('[data-station]')
        if(!control||control.disabled||!ctx.active())return
        const [key,a,b]=control.dataset.station.split('.')
        if(key==='test'){
          response=check(v)
          done=response===true
          if(done)ctx.complete(typeof pass==='function'?pass(v):pass,level>0)
          ctx.sound(done?'good':'bad')
          display()
          persist()
          const target=tile('result')
          if(target.getBoundingClientRect().bottom>innerHeight)target.scrollIntoView({block:'nearest'})
          return
        }
        if(key==='cue'){
          level=Math.min(level+1,hints.length)
          persist()
          feedback()
          tile('hints').scrollIntoView({block:'nearest'})
          return
        }
        if(key==='pin'){
          pinned=pinned?null:v.slice()
        }else{
          if(key==='set'){
            if(v[+a]===+b)return
            v[+a]=+b
          }else if(key==='back'&&pinned){
            v=pinned.slice()
          }else if(key==='reset'){
            v=initial()
            pinned=null
            if(done||ctx.done)level=0
          }else return
          done=false
          response=null
        }
        ctx.sound('tap')
        display()
        persist()
        if(key==='back')el('pin').focus({preventScroll:true})
      }
      function keydown(event){
        const current=event.target.closest('[data-axis]')
        if(!current||!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return
        const {children}=current
        const i=[...children].indexOf(event.target)
        if(i<0)return
        event.preventDefault()
        const last=children.length-1
        const k=event.key==='Home'?0:event.key==='End'?last:Math.min(last,Math.max(0,i+(event.key==='ArrowLeft'?-1:1)))
        children[k].focus({preventScroll:true})
        children[k].click()
      }
      root.addEventListener('click',handle)
      root.addEventListener('keydown',keydown)
      display()
      return ()=>{
        root.removeEventListener('click',handle)
        root.removeEventListener('keydown',keydown)
      }
    }
    mount.spec=spec
    return mount
  }
