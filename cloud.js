const portraits=['Сова','Амфора','Свиток','Лев','Кошка','Храм']
const avatars=[
['#254454','#8ec2be','M17 16L32 23L47 16L45 36Q43 48 32 52Q21 48 19 36Z','<circle cx="25" cy="31" r="7"/><circle cx="39" cy="31" r="7"/><path d="M29 38L32 43L35 38M24 28v5m16-5v5" stroke-width="3"/>'],
['#803a2c','#f0a65e','M24 13H40L37 22Q54 30 36 47L40 51H24L28 47Q10 30 27 22Z','<path d="M26 21C10 13 14 33 21 32M38 21C54 13 50 33 43 32M22 30H42M22 38H42M25 34L29 37L33 33L37 37L40 34"/>'],
['#395244','#ede0af','M15 19Q15 14 20 14H44Q50 14 50 22H43V46Q43 51 38 51H15Q10 51 13 43H21V22H15Z','<path d="M43 22V18M21 43H36Q34 51 40 51M26 23H37M26 28H37M26 33H33"/>'],
['#613048','#df9154','M32 10L43 17L51 20L48 39L32 54L16 39L13 20L21 17Z','<path fill="#f3c27b" d="M20 20L26 23H38L44 20L42 34L36 44H28L22 34Z"/><path d="M24 29L28 30M40 29L36 30M29 34H35L32 37ZM32 37V40M29 40H35"/>'],
['#194e54','#152a34','M16 14L27 23H37L48 14L46 36L40 43L44 50H20L24 43L18 36Z','<path stroke="#f8d48a" d="M21 30Q28 29 29 34Q22 34 21 30ZM43 30Q36 29 35 34Q42 34 43 30ZM30 37H34L32 39ZM24 44Q32 47 40 44M32 24V28"/>'],
['#374373','#ebc88c','M11 26L32 13L53 26V29H11ZM17 29H23V45H17ZM29 29H35V45H29ZM41 29H47V45H41ZM13 45H51V50H13Z','<circle cx="32" cy="22" r="2"/><path d="M15 26H49M18 33H22M30 33H34M42 33H46"/>']
].map(([bg,fill,path,marks])=>`<svg class="seal" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="32" fill="${bg}"/><circle cx="32" cy="32" r="28.5" fill="none" stroke="#f0cd89" stroke-width="1"/><g stroke="#281e20" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.6" fill="#ffdf95"><path fill="${fill}" d="${path}"/>${marks}</g></svg>`)
portraits.push('Пирамида','Анх','Лотос','Щит','Солнце','Перо','Луна','Корона','Звезда','Ваза','Горы','Парус')
;[
 ['#a54831','M10 46L34 14L54 46Z M34 14L39 46M25 26H41'],
 ['#124364','M32 30C4 8 60 8 32 30ZM32 30V51M19 32H45'],
 ['#802d61','M32 46Q13 46 12 26Q30 29 32 46Q34 29 52 26Q51 46 32 46ZM24 30Q24 22 32 13Q40 22 40 30L32 46Z'],
 ['#293452','M15 20L32 13L49 20Q49 42 32 51Q15 42 15 20ZM32 14V50M16 27H48'],
 ['#8c321f','M42 32A10 10 0 1 1 22 32A10 10 0 1 1 42 32ZM32 12V17M32 47V52M12 32H17M47 32H52M18 18L22 22M42 42L46 46M18 46L22 42M42 22L46 18'],
 ['#21535a','M20 42Q17 16 48 13Q49 42 20 42ZM14 50L40 23M29 33H39'],
 ['#353064','M36 13A19 19 0 1 0 51 39A18 18 0 0 1 36 13ZM42 20V30M37 25H47'],
 ['#702442','M17 40L12 21L25 30L32 15L39 30L52 21L47 40ZM18 46H46'],
 ['#273d58','M32 11L37 26L53 26L40 35L45 51L32 41L19 51L24 35L11 26L27 26Z'],
 ['#5b3a31','M24 13H40Q33 24 43 32Q51 41 38 50H26Q13 41 21 32Q31 24 24 13ZM20 36H44M20 42H44'],
 ['#2b5052','M10 45L27 16L44 45ZM36 31L42 22L55 45H44M21 27L27 30L33 27'],
 ['#195384','M13 40H51L43 48H21ZM31 13V36H14ZM36 20V36H49Z']
].forEach(([bg,d])=>avatars.push(`<svg class="seal" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="32" fill="${bg}"/><circle cx="32" cy="32" r="28" stroke="#ffd99b" fill="none"/><path d="${d}" stroke="#ffe2ad" fill="#ffb951" fill-opacity=".29" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.6"/></svg>`))
const statusText=t=>$('#status').textContent=t
const redirectURL=location.origin+location.pathname.replace(/index[.]html$/,'')
const localProfile=()=>readLocal('eastGuest',{nick:'Гость',avatar:0})
const snap=()=>JSON.parse(JSON.stringify({...state,selection}))
const stable=x=>JSON.stringify(x,(_,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v)
const eq=(a,b)=>stable(a)===stable(b)
const baseKey=()=>storeName()+':base'
function mergeState(base,local,remote){
 const result={...freshState(),...remote}
 result.imported=!!(local.imported||remote.imported)
 for(const k of ['done','bad','missedTasks','missedVisuals']){
  const a=base[k]||[],b=local[k]||[],r=remote[k]||[]
  result[k]=[...new Set([...r.filter(v=>!a.includes(v)||b.includes(v)),...b.filter(v=>!a.includes(v))])]
 }
 for(const k of ['tries','hits'])result[k]=(remote[k]||0)+(local[k]||0)-(base[k]||0)
 result.days=structuredClone(remote.days||{})
 for(const [day,row] of Object.entries(local.days||{})){
  let dest=result.days[day]??={}
  for(const [k,v] of Object.entries(row))dest[k]=(dest[k]||0)+v-(base.days?.[day]?.[k]||0)
 }
 result.memory={...remote.memory}
 for(const [k,v] of Object.entries(local.memory||{}))if(!eq(v,base.memory?.[k]))result.memory[k]=v
 result.selection=eq(base.selection||[],local.selection||[])?remote.selection||[]:local.selection
 return result
}
async function rpc(op,p={}){
 const {data,error}=await cloud.rpc('east_api',{op,p}).abortSignal(AbortSignal.timeout(12000))
 if(error)throw error
 return data
}
function refreshStatus(){
 $('#board').hidden=!connected
 const who=owner?profile||{nick:'Мой кабинет',avatar:0}:localProfile()
 $('#cab').innerHTML=mark29(who)+'<span>'+safe(!owner&&who.nick==='Гость'?'Мой кабинет':who.nick)+'</span>'
 $('#cab').title='Открыть профиль'
 statusText(owner?(connected?'Синхронизировано · '+profile.xp+' XP':'На устройстве · ждём сеть'):'Гостевой режим')
}
function themeName(){try{return localStorage.eastAppearance||'system'}catch{return 'system'}}
let lastAttempt=0
async function syncNow(){
 if(!owner)return; if(running){dirty=true;return}
 const uid=owner
 running=true;dirty=false;lastAttempt=Date.now()
 try{
  let res=await rpc('me')
  if(uid!==owner)return
  const prev=readLocal(baseKey(),{}),local=snap(),theme=themeName()
  for(let i=0;i<4;i++){
   let remote=res.doc[code]||{}, merged=mergeState(prev,local,remote)
   const pref=readLocal('eastPref:'+uid,null)
   const appearance=pref===null||pref===theme?res.doc.appearance||theme:theme
   const doc={...res.doc,[code]:merged,appearance}
   if(!eq(doc,res.doc)){
    res=await rpc('sync',{doc,rev:res.rev})
    if(uid!==owner)return
    if(res.conflict)continue
   }
   const final=mergeState(local,snap(),merged)
   const changed=!eq(final.selection,selection)
   selection=final.selection;delete final.selection
   state=final
   writeLocal(storeName(),state);writeLocal(selectionKey(),selection);writeLocal(baseKey(),merged)
   if(theme===themeName())try{localStorage.eastAppearance=appearance;window.dispatchEvent(new Event('eastTheme'))}catch{}
   writeLocal('eastPref:'+uid,appearance)
   profile=res;connected=true;refreshStatus();meter()
   if(mode===0&&!search&&!opened&&!dlg.open){if(changed)render();else renderQuestions()}
   return
  }
  throw Error('conflict')
 }catch(e){if(uid===owner){connected=false;refreshStatus();if(e.message?.includes('frozen'))statusText('Аккаунт приостановлен')}}
 finally{running=false;if(dirty)queueSync()}
}
function useAccount(uid){
 if(owner===uid)return
 if(owner)try{localStorage.eastAppearance=readLocal('eastGuestTheme','system');dispatchEvent(new Event('eastTheme'))}catch{}
 else if(uid)writeLocal('eastGuestTheme',themeName())
 owner=uid;profile=null;connected=false
 state=loadState();selection=readLocal(selectionKey(),[])
 g=mode=opened=filter=0;search='';sub=-1;review=false
 refreshStatus();render()
 if(uid)syncNow()
}
async function award(item,answer){
 const uid=owner
 try{const r=await rpc('answer',{course:code,item,answer})
 if(uid===owner&&r.xp){profile.xp+=r.xp;statusText('+'+r.xp+' XP · '+profile.xp+' XP')}return r.xp}
 catch{statusText('Ответ сохранён локально · без XP')}
}
function streak(){
 let i=state.days[todayKey()]?0:1,n=0
 while(state.days[todayKey(i++)])n++
 return n
}
const covers29=['Индиго','Закат','Нил','Аметист','Графит','Терракота','Сапфир','Олива']
const frames29=['Без рамки','Золото','Серебро','Медь','Бирюза','Сирень']
const titles29=['Без подписи','Летописец','Археолог','Хранитель архива','Исследователь','Египтолог','Знаток Востока','Папиролог','Читаю клинопись','Готовлюсь к сессии']
const look29=x=>Object.fromEntries([['cover',covers29],['frame',frames29],['title',titles29]].map(([k,a])=>[k,a.findIndex((_,i)=>String(i)===String(x?.[k]))>0?Number(x[k]):0]).concat([['bio',String(x?.bio??'').trim().slice(0,96)]]))
const mark29=x=>avatars[Number(x.avatar)]||avatars[0]
function card29(x,line){
 const {cover,frame,title,bio}=look29(x.look29)
 return `<div class="identity id29 c29-${cover}"><div class="rim29 f29-${frame}">${mark29(x)}</div><div><small>${title?titles29[title]:owner?'Личный кабинет':'Гостевой профиль'}</small><h2>${safe(x.nick||'Твой ник')}</h2>${bio?'<div class="bio29">'+safe(bio)+'</div>':''}<strong>${line}</strong></div></div>`
}
function edit29(){
 const uid=owner,person=uid?profile:localProfile()
 if(!person||uid&&!connected)return cabinet()
 const look=look29(person.look29)
 const select=(k,label,list)=>`<label>${label}<select name="${k}">${list.map((v,i)=>`<option value="${i}" ${i===look[k]?'selected':''}>${v}</option>`).join('')}</select></label>`
 popup(`<h2>Изменить профиль</h2><div id="preview29"></div>
 <form id="editProfile">
 <label>Никнейм · 2–28 символов<input required minlength="2" maxlength="28" name="nick" value="${safe(person.nick)}"></label>
 <fieldset class="picker"><legend>Аватар</legend>${avatars.map((v,i)=>`<label><input required type="radio" name="avatar" value="${i}" ${i===person.avatar?'checked':''}>${v}<span>${portraits[i]}</span></label>`).join('')}</fieldset>
 <div class="pair29">${select('cover','Обложка',covers29)}${select('frame','Рамка',frames29)}</div>
 ${select('title','Подпись',titles29)}
 <label>О себе · до 96 символов<input name="bio" maxlength="96" placeholder="Например, изучаю историю Египта" value="${safe(look.bio)}"></label>
 ${uid?`<span class="muted">Обложку, рамку, подпись и текст о себе видишь только ты.</span><label class="optin"><input type="checkbox" name="compete" ${person.compete?'checked':''}>Показывать мой ник, аватар и XP в рейтинге участникам сайта</label>`:'<span class="muted">Гостевой профиль хранится в этом браузере.</span>'}
 <div role="status" id="notice"></div>
 <div class="btns"><button class="primary">Сохранить</button><button type="button" class="outline" onclick="cabinet()">Отмена</button></div></form>`)
 dlg.scrollTop=0
 const form=$('#editProfile'),read=()=>{
  const p=Object.fromEntries(new FormData(form))
  return {nick:p.nick.trim(),avatar:Number(p.avatar),compete:!!p.compete,look29:look29(p)}
 }
 form.oninput=()=>{
  const p=read()
  form.elements.nick.setCustomValidity([...p.nick].length<2?'Введи минимум два символа без пробелов по краям.':'')
  $('#preview29').innerHTML=card29(p,'Предпросмотр')
 }
 form.oninput()
 submitForm('#editProfile',async ()=>{
  if(owner!==uid)return
  const p=read()
  if(uid){
   const saved=await rpc('profile',p)
   if(owner!==uid)return
   profile=saved
  }else{
   writeLocal('eastGuest',p)
   if(!eq(localProfile(),p))throw Error()
  }
  refreshStatus()
  if(form.isConnected){cabinet();$('#notice').textContent='Профиль сохранён'}
 })
}
function cabinet(){
 const person=owner?profile||{nick:'Аккаунт',avatar:0}:localProfile()
 const days=Object.entries(state.days).sort(([a],[b])=>b.localeCompare(a))
 const xp=owner?profile?.xp??0:days.reduce((a,[,d])=>a+(d.xp||0),0),level=1+Math.floor(xp/100)
 const goal=profile?.rules?.goal||100
 const badges=[state.done.length&&'Первый конспект',state.hits>=10&&'10 ответов',streak()>=3&&'3 дня подряд',days.some(([,d])=>d.tickets)&&'Оратор',xp>=goal&&'Знаток · '+goal+' XP'].filter(Boolean)
 popup(`${card29(person,'Уровень '+level+' · '+xp+' XP')}
 ${!owner||connected?'<button class="outline edit29" onclick="edit29()">Изменить профиль</button>':'<p>Для изменения профиля подключись к сети и нажми «Синхронизировать».</p>'}
 <div class="bar"><i style="width:${xp%100}%"></i></div><div class="muted">До уровня ${level+1} осталось ${100-xp%100} XP</div>
 <div class="numbers"><div><b>${state.done.length}/${qs.length}</b>Изучено</div><div><b>${streak()} дн.</b>Серия</div><div><b>${state.tries?Math.round(state.hits*100/state.tries)+'%':'—'}</b>Успех</div></div>
 <p class="muted">Ответы и самооценки · ${state.hits} из ${state.tries} успешных. К повторению · ${errorCount()}.</p>
 <div class="btns"><button class="outline" onclick="progress()">По разделам</button><button class="outline" onclick="dlg.close();tab(4);focusArea()">Повторить ошибки</button></div>
 <h3>Достижения</h3><div class="badges">${badges.map(b=>'<span>✓ '+b+'</span>').join('')||'Отметь первый изученный конспект.'}</div>
 <details><summary>История занятий · ${days.length} дн.</summary>${days.map(([day,d])=>`<div class="rank"><b>${safe(day)}</b><span>Ответы ${+d.hits}/${+d.tries} · Билеты ${+d.tickets} · Отметки ${+d.learned}</span></div>`).join('')||'<p>История начнётся с первого занятия.</p>'}</details>
 <details><summary>Как начисляется опыт</summary><p>За правильный ответ в тестах, парах, на карте или по фото — ${profile?.rules?.unit||10} XP. За практику с хронологией, источниками и ошибками — вдвое больше. Один раз за задание в сутки по Москве. Самооценка не приносит XP. Цель «Знаток» — ${goal} XP.</p><p>${owner?'В аккаунте опыт общий по дисциплинам. Сервер принимает до 80 наград в сутки с интервалом от двух секунд. При отсутствии сети практика сохраняется без рейтинговых баллов.':'Гостевой опыт остаётся на устройстве и не переносится в рейтинг.'}</p></details>
 <p class="muted">${storageLabel()}</p><div class="btns">${owner?`
 ${connected?`<button class="outline" onclick="reportForm()">Сообщить об ошибке</button>${profile.admin?'<button class="primary" onclick="admin()">Управление</button>':''}`:''}
 <button class="outline" onclick="syncNow().then(cabinet)">Синхронизировать</button><button class="outline" onclick="logout()">Выйти</button>`:cloud?'<button class="primary" onclick="loginForm()">Войти</button><button class="outline" onclick="loginForm(1)">Регистрация</button>':''}</div>
 ${owner&&connected&&!state.imported&&readLocal('east92'+suffix,null)?'<button class="mark" onclick="importGuest()">Скопировать гостевой прогресс без XP</button>':''}<p id="notice" role="status"></p>`)
 dlg.scrollTop=0
}
function importGuest(){
 const data=readLocal('east92'+suffix,{})
 if(state.imported)return
 state=mergeState({},data,state);state.imported=true;delete state.selection
 for(const d of Object.values(state.days))d.xp=0
 save();render();cabinet()
}
function submitForm(id,fn){
 const form=$(id)
 form.onsubmit=async e=>{
  e.preventDefault();const button=form.querySelector('button');button.disabled=true
  try{await fn(Object.fromEntries(new FormData(form)))}
  catch(e){if($('#notice'))$('#notice').textContent=e.message?.includes('conflict')?'Материал изменился. Открой редактор заново.':'Не удалось сохранить или выполнить запрос. Проверь данные, сеть и права доступа.'}
  finally{button.disabled=false}
 }
}
function loginForm(type=0){
 const title=['Войти','Регистрация','Восстановить пароль','Новый пароль'][type]
 popup(`<h2>${title}</h2>${(type===1||type===2)&&cfg.teamMail?'<p class="block">Встроенная почта Supabase доставляет письма только участникам проекта. Если твой адрес не входит в команду проекта, продолжай занятия в гостевом режиме. Прогресс сохранится в этом браузере.</p>':''}<form id="login">${type===3?'':'<label>Электронная почта<input type="email" name="email" autocomplete="email" required></label>'}
 ${type===2?'':`<label>Пароль<input name="password" type="password" autocomplete="${type?'new':'current'}-password" minlength="8" required></label>`}
 <button class="primary">${type===2?'Получить ссылку':type===3?'Сохранить пароль':title}</button></form>
 <p id="notice" role="status"></p>${type===0?'<button class="mark" onclick="loginForm(2)">Забыл пароль</button>':type!==3?'<button onclick="loginForm()">Ко входу</button>':''}
 <p class="muted">При входе прогресс и настройки сохраняются в Supabase и на этом устройстве. Участие в рейтинге добровольное. На общем устройстве выйди после занятия.</p>`)
 submitForm('#login',async p=>{
  let res=await [()=>cloud.auth.signInWithPassword(p),()=>cloud.auth.signUp({...p,options:{emailRedirectTo:redirectURL}}),()=>cloud.auth.resetPasswordForEmail(p.email,{redirectTo:redirectURL}),()=>cloud.auth.updateUser(p)][type]()
  if(res.error){
   const messages={email_address_not_authorized:'Встроенная почта не может отправить письмо на этот адрес. Гостевой режим доступен без регистрации.',over_email_send_rate_limit:'Достигнут лимит писем. Повтори попытку позднее.',email_not_confirmed:'Сначала подтверди адрес по ссылке из письма.',invalid_credentials:'Не удалось войти. Проверь почту и пароль.',weak_password:'Выбери более сложный пароль.',same_password:'Новый пароль должен отличаться от предыдущего.'}
   $('#notice').textContent=messages[res.error.code]||'Проверь почту, пароль и подтверждение адреса. При частых запросах подожди немного.';return
  }
  if(type===2||type===1&&!res.data.session){$('#notice').textContent='Проверь почту и папку «Спам». Перейди по ссылке из письма.';return}
  if(res.data.session)useAccount(res.data.session.user.id)
  if(type===3){popup('<h2>Пароль изменён</h2><button class="primary" onclick="cabinet()">В кабинет</button>');return}
  dlg.close()
 })
}
async function logout(){
 if(connected)await syncNow()
 const {error}=await cloud.auth.signOut({scope:'local'})
 if(error){statusText('Выход не выполнен. Проверь соединение.');return}
 useAccount('');dlg.close()
}
function reportForm(){
 popup('<h2>Сообщить об ошибке</h2><form id="report"><label>Номер вопроса и описание<textarea required name="body" minlength="3" maxlength="1100"></textarea></label><button class="primary">Отправить администратору</button></form><p id="notice"></p>')
 submitForm('#report',async p=>{await rpc('report',{body:code+' · '+p.body});popup('<h2>Сообщение принято</h2>')})
}
async function ranking(period='week'){
 popup(`<h2>Рейтинг</h2><div class="btns">${[['week','Неделя'],['month','Месяц'],['all','Всё время']].map(([v,t])=>`<button class="${period===v?'primary':'outline'}" onclick="ranking('${v}')">${t}</button>`).join('')}</div><p class="muted">Календарные периоды по Москве. Топ-100. Участие включается в профиле.</p><div id="ranks">Загрузка…</div>`)
 const out=$('#ranks')
 try{const rows=await rpc('board',{period})
 out.innerHTML=rows.map((r,i)=>`<div class="rank ${r.mine?'mark':''}"><span>${['🥇','🥈','🥉'][i]||i+1} ${mark29(r)} ${safe(r.nick)}${r.mine?' · ты':''}</span><b>${r.xp} XP</b></div>`).join('')||'Пока никто не набрал XP за этот период.'}
 catch{out.textContent='Не удалось загрузить рейтинг. Попробуй позже.'}
}
function courseMenu(list){
 notice27(list)
 if(!list.length)list=[{code:'east',content:{title:'Древний Восток'}}]
 $('#courses').innerHTML='<select aria-label="Дисциплина">'+list.map(x=>`<option value="${safe(x.code)}" ${x.code===code?'selected':''}>${safe(x.content.title)}</option>`).join('')+planned27.filter(([id])=>!list.some(x=>x.code===id)).map(([id,title])=>`<option value="${id}" disabled>${title} · В разработке</option>`).join('')+'</select>'
 $('#courses select').onchange=async e=>{const dest=e.target.value;if(owner)await syncNow();writeLocal('eastCourse',dest);location.reload()}
}
async function fetchCourses(){
 const {data,error}=await cloud.from('east_courses').select('*').order('code').abortSignal(AbortSignal.timeout(12000))
 if(error||!data?.length)return
 writeLocal('eastCatalog',data);courseMenu(data)
 if(!activeCourse&&east&&data.find(c=>c.code===code)?.rev===1)return
 if(!eq(data.find(c=>c.code===code)?.rev,activeCourse?.rev)&&!document.querySelector('#courses button')){
  const label=document.createElement('button');label.textContent='Обновить материалы';label.onclick=()=>location.reload();$('#courses').append(label)
 }
}
refreshStatus();courseMenu(catalog)
if(cloud){
 cloud.auth.onAuthStateChange((event,session)=>{
  setTimeout(()=>{
   if(event==='SIGNED_OUT'){useAccount('');if(dlg.open)dlg.close()}
   else if(session){useAccount(session.user.id);if(event==='PASSWORD_RECOVERY')loginForm(3)}
  },0)
 })
 fetchCourses().catch(()=>{})
 addEventListener('online',()=>{syncNow();fetchCourses().catch(()=>{})})
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncNow()})
 setInterval(()=>{if(!document.hidden&&Date.now()-lastAttempt>25000)syncNow()},30000)
 $('#appearance').addEventListener('change',()=>queueSync())
}
