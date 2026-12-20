let syncTimer, running=false,dirty=false
function queueSync(){
 if(!owner)return
 dirty=true
 clearTimeout(syncTimer)
 syncTimer=setTimeout(syncNow,750)
}
function storageLabel(){return owner&&connected?'Сохранение на устройстве и синхронизация с аккаунтом.':'Прогресс сохраняется в этом браузере.'}
function todayKey(offset=0){
 return new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Moscow'}).format(Date.now()-offset*86400000)
}
function dayLog(){return state.days[todayKey()]??={tries:0,hits:0,learned:0,tickets:0,xp:0}}
function activity(k,ok,value){
 const log=dayLog()
 log.tries++;if(ok)log.hits++
 const m=state.memory[k]??={miss:0,run:0}
 if(ok)m.run++;else{m.miss++;m.run=0}
 m.due=Date.now()+(ok?[1,3,7,14][Math.min(3,m.run-1)]*86400000:0)
 if(!ok||!value)return
 if(owner){if(connected)award(k,value);return}
 const key=todayKey()+'/'+k
 if(!state.awards[key]){state.awards[key]=1;log.xp+=k.startsWith('task')?20:10}
}
function adaptive(arr){
 const weight=x=>{let m=state.memory[x.k];return !m?1:m.due>Date.now()?0:2+m.miss/(1+m.run)}
 return shuffle(arr).sort((a,b)=>weight(b)-weight(a))
}
function taskWeak(q){return east&&workshop.some(t=>state.missedTasks.includes(t.k)&&t.ids.includes(q.id))}
function taskErrors(){return workshop.filter(t=>state.missedTasks.includes(t.k)&&chosenFor(t))}
function chosenFor(t){return base().some(q=>t.ids.includes(q.id))}
function errorCount(){return state.bad.length+visualMistakes().length+state.missedTasks.length}
function showTaskErrors(){
 const items=taskErrors()
 if(items.length)$('#body').insertAdjacentHTML('afterbegin','<button class="primary" onclick="practiceLab(taskErrors())">Повторить практику · '+items.length+'</button>')
}
function ticket(){
 const set=shuffle(chosen()).slice(0,2),body=$('#body')
 if(!set.length){body.innerHTML=empty();return}
 body.innerHTML=`<div class="heading"><h2>Устный билет</h2><button class="outline" onclick="ticket()">Другой билет</button></div><p class="muted">Сначала ответь вслух. Назови даты, участников, причины и последствия. Приведи пример из источника.</p>`+set.map((q,i)=>`<section class="block"><small>ВОПРОС ${q.id}</small><h3>${q.title}</h3><details><summary>Сверить с конспектом</summary>${note(q)}<div class="btns"><button class="outline" data-ticket="${i}">Нужно повторить</button><button class="primary" data-ticket="${i}">Ответил уверенно</button></div></details></section>`).join('')+'<div id="ticketEnd" aria-live="polite"></div>'
 let finished=0
 body.querySelectorAll('[data-ticket]').forEach(b=>b.onclick=()=>{
  const q=set[+b.dataset.ticket],ok=b.classList.contains('primary')
  for(const f of q.facts)if(!ok&&!bad(f.k))state.bad.push(f.k)
  b.parentElement.textContent=ok?'Самооценка сохранена':'Термины добавлены в «Ошибки»'
  if(++finished===set.length){dayLog().tickets++;$('#ticketEnd').innerHTML='<p>Билет разобран. За самооценку XP не начисляется.</p><button class="primary" onclick="ticket()">Следующий билет</button>'}
  save()
 })
}
let strand='all'
function practiceLab(retry){
 const menu=mode===11&&!retry?'<div class="filters strands">'+[['all','Всё'],['culture','Культура'],['regalia','Регалии']].map(([key,title])=>`<button aria-pressed="${key===strand}" class="${key===strand?'chosen':'outline'}" onclick="strand='${key}';practiceLab()">${title} · ${workshop.filter(t=>t.type===11&&chosenFor(t)&&(key==='all'||key===t.kind)).length}</button>`).join('')+'</div>':'' 
 const tasks=adaptive(retry||workshop.filter(t=>t.type===mode&&chosenFor(t)&&(mode!==11||strand==="all"||strand===t.kind)))
 const panel=$('#body')
 if(!tasks.length){panel.innerHTML=menu+'<h2>'+names[mode]+'</h2><p>Для выбранных тем пока нет практики этого типа.</p><button class="primary" onclick="change(0)">Все разделы</button>';return}
 let pos=0,points=0
 function ask(){
  const t=tasks[pos],order=[]
  if(!t){panel.innerHTML=`<h2>Верно · ${points} из ${tasks.length}</h2><div class="btns"><button class="primary" onclick="render()">Новый набор</button><button class="outline" onclick="tab(4)">К ошибкам</button></div>`;return}
  const chron=t.type===8
  let list=shuffle(t.items)
  if(chron&&list.join('|')===t.items.join('|'))list.reverse()
  panel.innerHTML=menu+`<div class="heading"><b>${names[t.type]} · ${pos+1} из ${tasks.length}</b><button class="outline" onclick="render()">Заново</button></div><div class="bar"><i style="width:${100*pos/tasks.length}%"></i></div><p class="muted">${chron?'Нажимай на события от самого раннего к самому позднему.':t.type===11?(t.kind==='regalia'?'Регалии · знаки власти':'Культура · памятники и традиции'):t.type===9?'Учебный пересказ источника · выбери обоснованный вывод':'Выбери неверное утверждение'}</p><h3>${t.title}</h3><div id="lab"></div><div id="check" aria-live="polite"></div>`
  function draw(){
   $('#lab').innerHTML=list.map((v,i)=>`<button class="option outline ${order.includes(v)?'chosen':''}" data-opt="${i}">${order.includes(v)?(order.indexOf(v)+1)+'. ':''}${v}</button>`).join('')+(chron?'<div class="btns"><button class="primary" id="verify" '+(order.length===list.length?'':'disabled')+'>Проверить</button><button class="outline" id="undo">Отменить шаг</button></div>':'')
   $('#lab').querySelectorAll('[data-opt]').forEach(b=>b.onclick=()=>{
    const v=list[+b.dataset.opt]
    if(!chron)return check(v)
    if(order.includes(v))order.splice(order.indexOf(v),1);else order.push(v)
    draw()
   })
   if(chron){$('#verify').onclick=()=>check(order.join('|'));$('#undo').onclick=()=>{order.pop();draw()}}
  }
  function check(v){
   const answer=chron?t.items.join('|'):t.items[0],ok=v===answer
   state.missedTasks=state.missedTasks.filter(k=>k!==t.k)
   if(!ok)state.missedTasks.push(t.k);else {points++;state.hits++}
   state.tries++;activity(t.k,ok,v);save()
   $('#lab').innerHTML='<div class="muted">Твой ответ · '+v.replaceAll('|',' → ')+'</div>'
   $('#check').innerHTML=`<section class="block ${ok?'correct':'wrong'}"><b>${ok?'Верно!':'Разберём ошибку'}</b><p>${chron?t.items.join(' → '):t.type===10?'Ошибочное утверждение — «'+answer+'»':answer}</p>${t.why}</section><div class="btns"><button class="primary" id="goNext">${pos+1===tasks.length?'Итоги':'Далее'}</button><button class="outline" onclick="peek(${t.id})">Конспект № ${t.id}</button></div>`
   $('#goNext').onclick=()=>{pos++;ask();focusArea()}
  }
  draw()
 }
 ask()
}
