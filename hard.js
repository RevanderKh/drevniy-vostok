// Final practice uses only the completed set. Avoid recursive review rounds.
function consolidate(items,kind='facts'){
 if(!items.length)return
 const missed=x=>kind==='visual'?state.missedVisuals.includes(x.k):kind==='lab'?state.missedTasks.includes(x.k):bad(x.k)
 const unique=[...new Map(items.map(x=>[x.k,x])).values()]
 const set=shuffle(unique).sort((a,b)=>Number(missed(b))-Number(missed(a))).slice(0,3)
 const box=$('#play')||$('#body')
 box.insertAdjacentHTML('beforeend',`<section class="block"><h3>Закрепление · ${set.length}</h3><p>${set.some(missed)?'Сначала вернёмся к ошибкам.':'Проверим, что запомнилось.'} ${kind==='facts'?'Вспомни ответ без подсказок.':'Варианты будут перемешаны.'}</p><button class="primary" id="fixNow">Закрепить материал</button></section>`)
 $('#fixNow').onclick=()=>{focusArea();if(kind==='lab')practiceLab(set,true);else if(kind==='visual')startVisual(set,true);else written(set,false,true)}
}
function hardIntro(){
 const pool=base().flatMap(q=>q.facts)
 $('#body').innerHTML=`<div class="heading"><h2>Хард-мод</h2><b class="mark">×2 XP</b></div><section class="block"><h3>Две жизни · 25 секунд на ответ</h3><p>Введи термин, дату или имя по описанию. Для правителей укажи номер римскими или арабскими цифрами. Принимаются известные варианты имён. Регистр, пробелы, дефисы и «ё» не важны.</p><p>Пропуск, ошибка или истечение времени стоят одной жизни. В финале ещё три вопроса из этого блока без права на ошибку для бонуса.</p></section><p>За первое верное решение каждого вопроса за день — двойной XP. За полный блок и чистый финал — ещё 5 базовых наград раз в день. Действуют дневной лимит и пауза между начислениями.</p><div class="btns"><button class="primary" id="hardStart" ${pool.length?'':'disabled'}>Начать · ${Math.min(10,pool.length)} из ${pool.length}</button><button class="outline" onclick="chooseTopics()">Выбрать темы</button></div>${pool.length<10?'<p class="muted">Для бонуса выбери темы минимум с 10 фактами. Можно пройти короткий блок без бонуса.</p>':''}`
 $('#hardStart').onclick=()=>written(adaptive(pool).slice(0,10),true,false)
}
function canonical(s){return s.toLowerCase().replaceAll('ё','е').replace(/[^а-яa-z0-9]/g,'')}
function written(items,hard,final,eligible=false){
 const box=$('#body'),user=owner
 let pos=0,misses=0,proof={}
 function next(){
  if(!box.isConnected||owner!==user)return
  focusArea()
  if(pos===items.length||hard&&!final&&misses>=2){
   const lost=hard&&!final&&misses>=2
   box.innerHTML=`<h2>${lost?'Жизни закончились':final?'Закрепление завершено':'Основной блок пройден'}</h2><p>Верно · ${pos-misses} из ${pos}</p><p id="reward" aria-live="polite"></p><div class="btns"><button class="primary" id="again">${hard?'Новая попытка':'Новый набор'}</button><button class="outline" onclick="tab(4)">К ошибкам</button></div>`
   $('#again').onclick=()=>render()
   if(!final){
    const set=shuffle(items.slice(0,pos)).sort((a,b)=>Number(bad(b.k))-Number(bad(a.k))).slice(0,3)
    $('#reward').textContent=lost?'Разбери ошибки перед следующей попыткой.':'Повтори ключевые факты по памяти.'
    $('#again').insertAdjacentHTML('beforebegin','<button class="primary" id="lastRound">Закрепление · '+set.length+'</button>')
    $('#lastRound').onclick=()=>written(set,true,true,!lost&&pos===10)
   }else if(hard&&eligible&&!misses)bonus($('#reward'),proof)
   else if(hard)$('#reward').textContent=misses?'Для бонуса пройди финал без ошибок.':'Для бонуса пройди полный блок из 10 вопросов и финал.'
   return
  }
  const f=items[pos],decoder=document.createElement('textarea')
  decoder.innerHTML=f.a
  const answer=decoder.value
  box.innerHTML=`<div class="heading"><b>${final?'Закрепление':'Хард-мод'} · ${pos+1} из ${items.length}</b><strong class="mark">${hard&&!final?'♥ '.repeat(2-misses):''}<span id="seconds"></span></strong></div><div class="bar"><i style="width:${100*pos/items.length}%"></i></div><h3 style="margin:22px 0">${f.b}</h3><form id="solve"><input aria-label="Ответ" autocomplete="off" spellcheck="false" style="font-size:16px;width:100%;padding:14px;border:1px solid var(--line);border-radius:12px" placeholder="Ответ по памяти"><div class="btns"><button class="primary">Проверить</button><button type="button" class="outline">Не помню</button></div></form><div id="verdict" aria-live="polite"></div>`
  const form=$('#solve'),input=form.querySelector('input'),clock=$('#seconds'),end=Date.now()+25000
  let timer
  function check(skip=false){
   clearInterval(timer)
   if(!form.isConnected||owner!==user)return;clock.textContent=''
   const timeout=hard&&Date.now()>=end,ok=!skip&&!timeout&&accept24(input.value,answer)&&!!canonical(answer)
   if(!ok)misses++
   else proof[f.k]=answer
   if(hard){
    state.tries++;if(ok)state.hits++
    state.bad=state.bad.filter(x=>x!==f.k);if(!ok)state.bad.push(f.k)
    activity(f.k,ok,null);save()
   }else record(f,ok,ok?answer:null)
   const typed=input.value
   form.remove();pos++
   $('#verdict').innerHTML=`<section class="block ${ok?'correct':'wrong'}"><b>${timeout?'Время вышло':ok?'Верно':'Правильный ответ'} · ${f.a}</b>${!ok&&typed?'<p>Твой ответ · '+safe(typed)+'</p>':''}<p>${qs[f.id-1].n}</p><strong id="earned"></strong></section><button class="primary" id="proceed">${pos===items.length||!final&&hard&&misses===2?'Итоги':'Далее'}</button>`
   $('#proceed').onclick=next
   if(hard&&ok&&!final)payHard($('#earned'),'taskHard:'+f.k,answer,20)
  }
  form.onsubmit=e=>{e.preventDefault();if(input.value.trim())check()}
  form.querySelector('[type=button]').onclick=()=>check(true)
  if(hard){
   clock.textContent='25 с'
   timer=setInterval(()=>{if(!form.isConnected||owner!==user){clearInterval(timer);return}
    const left=Math.max(0,Math.ceil((end-Date.now())/1000));clock.textContent=left+' с';if(!left)check(true)
   },200)
  }
  input.focus({preventScroll:true})
 }
 next()
}
function bonus(el,proof){payHard(el,'hardFinal',proof,50)}
async function payHard(el,k,value,amount){
 const tag=todayKey()+'/'+k
 let points=0
 if(owner){
  if(!connected){el.textContent='Нет связи · без XP';return}
  el.textContent='Проверяем награду…'
  points=await award(k,value)
 }else if(!state.awards[tag]){state.awards[tag]=1;dayLog().xp+=amount;save();points=amount}
 el.textContent=points?`${k==='hardFinal'?'Чистый финал · ':''}+${points} XP`:points==null?'Без связи · без XP':'Без новых XP · повтор или ограничение начисления'
}
