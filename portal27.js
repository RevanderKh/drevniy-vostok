const planned27=[['ege-history','Предметная подготовка к ЕГЭ (история)'],['ege-social','Предметная подготовка к ЕГЭ (обществознание)']]
let install27=null
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();install27=e;const b=document.querySelector('#install27');if(b)b.hidden=false})
window.addEventListener('appinstalled',()=>{install27=null;if(document.querySelector('#install27'))updates27()})
function updates27(){
 const installed=matchMedia('(display-mode: standalone)').matches||navigator.standalone
 popup(`<h2>Что нового</h2><section class="block"><b>2.9 · 25 декабря 2026</b><p>Открой кабинет и нажми «Изменить профиль». Выбери ник, один из 18 аватаров, обложку, рамку и подпись. Перед сохранением увидишь результат.</p></section><section class="block"><b>2.8 · 25 декабря 2026</b><p>В «Конспектах» выбери «Кратко». На каждый вопрос — два тезиса. В пятиминутке вспомни ответ до подсказки и повтори трудные темы.</p><p>В оформлении теперь 12 палитр, новые фоны и обложки.</p></section><section class="block"><b>2.7 · 24 декабря 2026</b><p>В каждой из 92 тем появилось по три дополнительных вопроса. В конце конспекта можно пройти проверку из пяти или семи заданий.</p><p>Добавлены обложки разделов, статистика для администратора и подготовка к установке на устройство.</p></section>
 <details class="supp"><summary>2.6 · 21 декабря 2026</summary>Справочник, фотозадания, панорама Гизы и настройки чтения.</details>
 <h3>Предметы в разработке</h3>${planned27.map(x=>'<p>'+x[1]+'</p>').join('')}
 <h3>ИстФак на устройстве</h3>${installed?'Уже открыт в отдельном окне.':`<button id="install27" class="primary" ${install27?'':'hidden'}>Установить</button><p>На iPhone открой сайт в Safari, нажми «Поделиться» и «На экран Домой». В Chrome или Edge найди установку приложения в меню браузера. Если установка недоступна, можно создать ярлык.</p><p>Для входа и синхронизации нужен интернет.</p>`}`)
 const b=$('#install27')
 if(b)b.onclick=async()=>{if(!install27)return;const event=install27;install27=null;b.hidden=true;await event.prompt()}
}
function cover27(unit,n,total){
 const i=units25.indexOf(unit),pics=['view20','view5','view11','museum2','view14','view16','museum0','view6','view4','view0','view9','view8','view11','view25','museum13','view17','view19','view18','view20','museum7','view16','view9','museum2']
 const m=museum.find(x=>x.src===pics[i]+'.webp')
 return `<div class="chapter25 cover27"><div><div class="num27">РАЗДЕЛ ${String(i+1).padStart(2,'0')}</div><strong>${unit[1]}</strong><div class="bar"><i style="width:${100*n/total}%"></i></div><small>Изучено ${n} из ${total}</small></div>${m?`<button aria-label="Обложка · ${m.name}, автор и лицензия" onclick="zoom26('${m.k}')"><img loading="lazy" alt="" src="${m.src}"></button>`:''}</div>`
}
async function stats27(){
 const out=$('#stats27')
 out.textContent='Загружаем…'
 try{
 const {data:s,error}=await cloud.rpc('east_stats27').abortSignal(AbortSignal.timeout(12000))
 if(error||!s)throw Error()
 const [tries,hits,players]=s.east
 out.innerHTML=`<h3>Активность за 7 дней</h3><p>Заработали XP за неделю · <b>${s.week}</b><br>Участвуют в рейтинге · ${s.participants}<br>Всего начислено · ${s.xp} XP</p><table><thead><tr><th>Дата, МСК</th><th>Получили XP</th><th>XP</th></tr></thead><tbody>${s.days.map(([d,n,x])=>`<tr><td>${d.slice(5).split('-').reverse().join('.')}</td><td>${n}</td><td>${x}</td></tr>`).join('')}</tbody></table><p>Древний Восток за всё время · ${players} профилей с попытками. Верно ${hits||0} из ${tries||0}${tries?' ('+Math.round(hits*100/tries)+'%)':''}.</p><small>Данные по XP отражают начисления, а не посещения. Попытки взяты из синхронизированного прогресса, включая самооценку карточек. Гостевые занятия без переноса не учитываются.</small>`
 }catch{out.textContent='Не удалось получить статистику. Проверь подключение и права.'}
}
function export27(){
 const url=URL.createObjectURL(new Blob([JSON.stringify(consoleData.courses,null,2)],{type:'application/json'}))
 const a=document.createElement('a');a.href=url;a.download='IstFak-courses-'+todayKey()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)
}
function notice27(list){
 const news=list.find(x=>x.code==='east')?.content?.announcement
 const el=$('#news27')
 el.hidden=!news;el.textContent=news||''
}
if('serviceWorker' in navigator&&location.protocol!=='file:')window.addEventListener('load',()=>navigator.serviceWorker.register('./sw27.js').catch(()=>{}))
