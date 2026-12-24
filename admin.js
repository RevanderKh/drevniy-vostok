let consoleData,draft
async function admin(action={}){
 try{
  consoleData=await rpc('admin',action)
  const {people,courses,reports,rules}=consoleData
  popup(`<h2>Управление</h2>${action.action?'<p class="mark">Изменения сохранены</p>':''}
   <div class="btns"><button class="primary" onclick="stats27()">Статистика</button><button class="outline" onclick="export27()">Скачать курсы · JSON</button></div><div id="stats27" aria-live="polite"></div>
   <details><summary>Объявление на главной</summary><form id="announcement27"><label>Видно всем. Для снятия очисти поле.<textarea name="news" maxlength="700">${safe(courses.find(x=>x.code==='east')?.content?.announcement)}</textarea></label><button class="primary">Сохранить объявление</button></form></details>
   <h3>Дисциплины</h3><div class="btns">${courses.map((c,i)=>`<button class="outline" onclick="editor(${i})">${safe(c.content.title)}${c.visible?'':' · скрыта'}</button>`).join('')}<button class="primary" onclick="editor(-1)">Добавить</button></div>
   <details><summary>Опыт и достижения</summary><form id="rules"><label>XP за ответ · практика ×2<input name="unit" type="number" min="1" max="100" required value="${rules.unit}"></label><label>Порог XP для «Знатока»<input name="goal" type="number" min="1" max="100000" required value="${rules.goal}"></label><button class="primary">Сохранить</button></form></details>
   <details><summary>Участники · ${people.length}</summary><input type="search" id="people27" aria-label="Поиск участников" placeholder="Ник или часть ID">${people.map((u,i)=>`<div class="rank"><span>${safe(u.nick)} · ${safe(u.id.slice(0,8))}</span>${u.admin?'Администратор':`<button class="mark" onclick="moderate('freeze',${i})">${u.frozen?'Разблокировать':'Приостановить'}</button>`}</div>`).join('')}</details>
   <details><summary>Открытые обращения · ${(reports||[]).filter(r=>!r.closed).length}</summary>${(reports||[]).map((r,i)=>`<div class="block">№ ${r.id} · ${safe(r.created.slice(0,10))}<p>${safe(r.body)}</p><button class="mark" onclick="moderate('resolve',${i})">${r.closed?'Открыть снова':'Решено'}</button></div>`).join('')}</details>
   <button onclick="cabinet()">В кабинет</button><p id="notice"></p>`)
  $('#people27').oninput=e=>e.target.closest('details').querySelectorAll('.rank').forEach(el=>el.style.display=norm(el.querySelector('span').textContent).includes(norm(e.target.value.trim()))?'':'none')
  submitForm('#announcement27',async p=>{
   const course=courses.find(x=>x.code==='east')
   await admin({action:'publish',course:'east',rev:course.rev,visible:true,content:{...course.content,announcement:p.news.trim()}})
  })
  submitForm('#rules',p=>admin({action:'rules',...p}))
  if(action.action==='publish')fetchCourses().catch(()=>{})
 }catch(e){popup('<h2>Изменения не сохранены</h2><p>'+(e.message?.includes('conflict')?'Курс уже изменился. Открой актуальную версию.':'Проверь соединение и права администратора.')+'</p><button onclick="admin()">Обновить</button>')}
}
function moderate(action,i){
 const row=action==='freeze'?consoleData.people[i]:consoleData.reports[i]
 if(action==='freeze'&&!confirm('Изменить доступ к облачным функциям для '+row.nick+'?'))return
 admin({action,id:row.id,value:!(row.frozen||row.closed)})
}
function editor(i){
 draft=i<0?{code:'c-'+crypto.randomUUID(),visible:true,rev:0,content:{title:'',groups:['Все разделы','Введение'],rows:[]}}:structuredClone(consoleData.courses[i])
 drawEditor(0)
}
function drawEditor(index){
 const c=draft.content,q=c.rows[index]||['','',1,'','','']
 popup(`<h2>Редактор курса</h2><p class="muted">Сохрани вопрос, прежде чем выбрать другой. Номера вопросов постоянны для сохранения прогресса.</p>
 <form id="editor"><label>Дисциплина<input required maxlength="100" name="title" value="${safe(c.title)}"></label>
 ${draft.code==='east'?'':'<label class="optin"><input type="checkbox" name="visible" '+(draft.visible?'checked':'')+'>Опубликовать</label>'}
 <label>Темы по одной на строке. Новые добавляй в конец<textarea id="topicsEdit" required>${safe(c.groups.slice(1).join('\n'))}</textarea></label>
 <label>Вопрос<select id="chooseQ">${c.rows.map((r,j)=>`<option value="${j}" ${index===j?'selected':''}>${j+1}. ${safe(r[0].slice(0,50))}</option>`).join('')}<option value="${c.rows.length}" ${index===c.rows.length?'selected':''}>＋ Новый вопрос</option></select></label>
 <label>Заголовок<input required name="question" value="${safe(q[0])}"></label>
 <label>Номер темы по порядку<input type="number" required min="1" name="group" value="${+q[2]}"></label>
 <label>Конспект<textarea required name="note">${safe(q[1])}</textarea></label>
 <label>Минимум пять разных пар «термин:значение», каждая с новой строки<textarea required name="facts">${safe(q.slice(3).join('\n'))}</textarea></label>
 <button class="primary">Сохранить курс и вопрос</button></form><p id="notice"></p><button onclick="admin()">Назад</button>`)
 $('#chooseQ').onchange=e=>drawEditor(+e.target.value)
 submitForm('#editor',async p=>{
  const groups=['Все разделы',...$('#topicsEdit').value.trim().split('\n').map(x=>x.trim())],facts=p.facts.trim().split('\n').map(x=>x.trim())
  if(groups.length<c.groups.length||groups.some(x=>!x)||!groups[p.group]||new Set(facts.map(f=>norm(f.split(':')[0].trim()))).size<Math.max(5,q.length-3)||facts.some(x=>!/^.+:.+/.test(x))||!p.title.trim()||!p.question.trim()||!p.note.trim()){
   $('#notice').textContent='Нужно минимум пять разных терминов. Сохрани старые позиции и проверь номер темы. Не оставляй пустых строк и не удаляй существующие темы.';return
  }
  c.title=p.title;c.groups=groups;c.rows[index]=[p.question,p.note,+p.group,...facts]
  await admin({action:'publish',course:draft.code,rev:draft.rev,content:c,visible:draft.code==='east'||!!p.visible})
 })
}
