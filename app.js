const $=s=>document.querySelector(s),dlg=$('dialog'),area=$('article'),paths=[
'M2 9h20L12 3 2 9ZM3 21h18M5 18V12M10 18V12M14 18V12M19 18V12M12 6v.1',
'M12 6v.1M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M10 10h2v6h2',
'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
'M8 8h13v13H8zM4 16 2 4l13-2 .5 3',
'M8 4H4v17h16V4h-4M9 2h6v4H9zM8 13l3 3 5-6',
'M3 4h5v5H3zM16 15h5v5h-5zM3 15h5v5H3zM16 4h5v5h-5zM8 6.5c5 0 3 11 8 11M8 17.5q2 0 2-2M16 6.5q-2 0-2 2',
'M3 11a9 9 0 1 1 2 7M3 4v7h7M12 8v5l3 2',
'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
'M5 4h14v16H5zM8 8h8M8 12h8M8 16h4',
'M2 20h20v-4h-3v-4h-3V8h-2V4h-4v4H8v4H5v4H2zM5 16h14M8 12h8',
'M4 4l16 16M20 4 4 20M4 15l5 5M15 4l5 5M4 4l4 1M20 4l-1 4',
'M3 21V5h4v4h3V5h4v4h3V5h4v16H3ZM10 21v-6a2 2 0 0 1 4 0v6',
'M2 20 10 5l8 15H2ZM14 12l3-5 6 13h-5M10 5l2 15',
'M2 19 9 5l5 10 4-7 5 11H2Z',
'M2 15l3 4h14l3-4H2ZM12 3v12M12 3 4 12h8M15 6l4 6h-4',
'M12 21C4 18 2 13 3 9c5 0 8 4 9 12 1-8 4-12 9-12 1 4-1 9-9 12ZM8 10l4-7 4 7',
'M4 20h16M6 20v-6m12 6v-6M3 14h18l-9-5-9 5ZM5 8h14l-7-5-7 5Z',
'M4 20 17 7M6 4Q15 1 21 11L13 7Z',
'M5 12l5 5 9-10','M6 9l6 6 6-6','M6 15l6-6 6 6',
'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0M15 15l6 6',
'M3 7h4m4 0h10M3 17h10m4 0h4M7 5h4v4H7zM13 15h4v4h-4Z']
const icon=n=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[n]+'"/></svg>'

$('#brand').insertAdjacentHTML('afterbegin',icon(0));$('#info').insertAdjacentHTML('afterbegin',icon(1));$('#info').ariaLabel='Об экзамене'
const summaries=['От пирамид Гизы к храмам Карнака менялись формы царской памяти. В литературе сравни «Тексты пирамид», «Рассказ Синухета» и «Книгу мёртвых». В Амарне обрати внимание на семейные сцены при Эхнатоне.','Древнее царство — ополчение округов и нубийские лучники. Среднее — гарнизоны и крепости у порогов Нила. Новое — постоянное войско, колесницы и походы в Азию. Примеры — Бухен, Мегиддо и Кадеш.','Фараон поручал управление чати, чиновникам и номархам. Писцы вели учёт, жрецы управляли храмовыми хозяйствами. Земледельцы платили подати и выполняли повинности. На стройках работали как постоянные мастера, так и сменные бригады.','Манефон систематизировал царей по династиям. Шампольон в 1822 году объяснил чтение иероглифов. Мариет в 1858 году организовал Службу древностей. Питри датировал погребения по керамике. Картер в 1922 году открыл гробницу Тутанхамона.']
const groups=['Все разделы','Общие вопросы','Шумеры','Аккад и Ур','Ассирия','Вавилония','Древний Египет','Передняя Азия','Древняя Персия','Левант','Эллинизм','Древняя Индия','Древний Китай','Археология'],gi=[7,2,9,10,11,9,12,13,0,14,0,15,16,17],names=['Конспект','Карточки','Тесты','Сопоставление','Ошибки','Памятники','Карты'],extra={2:[81],4:[82],5:[83],6:[84,85],7:[79,80],8:[86],9:[87,92],11:[88],12:[89]},eg=['Культура','Армия','Общество','Исследователи'],en=[[41,42,44,47,85],[36,38,39,43,45],[32,33,34],[30,31,84,85]]
if(east&&source?.summaries)summaries.splice(0,summaries.length,...source.summaries.map(safe))
names.push('Билеты','Хронология','Источники','Найди ошибку','Культура','Личности','Заучивание','Хард-мод','Срез','СДО · 48')
if(source) groups.splice(0,groups.length,...source.groups.map(safe))
if(!east) Object.keys(extra).forEach(k=>delete extra[k])
const qs=data.map(([title,n,...facts],i)=>({id:i+1,title,n,g:source?source.rows[i][2]:i===28?1:[0,11,14,18,23,28,47,55,61,66,69,73,78,92].findIndex(x=>i<x),facts:facts.map((x,j)=>{let [a,b]=[x.split(':')[0],x.split(':').slice(1).join(':')];return {a,b,id:i+1,k:(i+1)+'-'+j}})})),all=qs.flatMap(q=>q.facts),group=g=>qs.filter(q=>!g||q.g===g||extra[g]?.includes(q.id)),shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
let state=loadState()
let mode=0,g=0,sub=-1,filter=0,search='',opened=0,showFilter=false,count=10,deck=[],idx=0,score=0,answered=false,review=false,pairs=[],left=null,right=null,solved=[],miss=[],prior=null
const done=id=>state.done.includes(id),bad=k=>state.bad.includes(k),weak=q=>q.facts.some(f=>bad(f.k))||visualWeak(q)||taskWeak(q),select=(val,opts,action,label)=>'<select aria-label="'+label+'" onchange="'+action+'">'+opts.map(([i,t])=>'<option value="'+i+'" '+(val==i?'selected':'')+'>'+t+'</option>').join('')+'</select>',norm=s=>s.toLowerCase().replaceAll('ё','е'),base=()=>group(g).filter(q=>!selection.length||selection.includes(q.id)).filter(q=>sub<0||en[sub].includes(q.id)),chosen=()=>base().filter(q=>[true,!done(q.id),done(q.id),weak(q)][filter]),opts=()=>groups.map((x,i)=>[i,x+' ('+group(i).length+')'])
function save(){writeLocal(storeName(),state);meter();queueSync()}
function meter(){nav25();let n=state.done.length,p=Math.round(n/qs.length*100);$('#meter').innerHTML='<div class="heading"><span>Изучено <b>'+n+' из '+qs.length+'</b> вопросов</span><strong>'+p+'%</strong></div><div class="bar"><i style="width:'+p+'%"></i></div>';$('#tabs').innerHTML=names.map((x,i)=>i===0||i>=15||!east&&[5,6,8,9,10,11,12,13,14,15,16].includes(i)?'':'<button class="'+(mode===i?'active':'')+'" onclick="tab('+i+')">'+icon(i>=7?[8,1,16,10,0,9,8,10,8,16][i-7]:i===5?0:i===6?13:i+2)+'<span>'+(i===3?'<span class="long">Сопоставление</span><span class="short">Пары</span>':x)+(i===4&&(errorCount())?' · '+(errorCount()):'')+'</span></button>').join('');modes26()}
function home(){mode=0;change(0);scrollTo(0,0)}
function change(i){if(east){region24=group24[i]||"";kind24=labels24[0]}selection=[];g=i;sub=-1;filter=0;search='';opened=0;showFilter=false;review=false;render()}
function tab(i){if(east&&i>=15&&mode<15)regionFromGroup();mode=i;review=false;if(i===4){selection=[];g=0;sub=-1;filter=0}render();if(i>0&&i<15)focusArea()}
function render(){
writeLocal(selectionKey(),selection);queueSync()
meter();$('aside').innerHTML='<h3>Разделы</h3>'+groups.map((x,i)=>'<button onclick="change('+i+')" class="'+(i===g?'active':'')+'">'+(east&&flags24[group24[i]]?flag24(group24[i]):icon(gi[i]??8))+x+'<span>'+group(i).length+'</span></button>').join('')
area.innerHTML='<div class="mobile">'+select(g,opts(),'change(+this.value)','Раздел')+'</div>'+(east&&g===6?'<div class="filters egypt">'+eg.map((x,i)=>'<button class="'+(sub===i?'chosen':'tag')+'" onclick="sub=sub==='+i+'?-1:'+i+';search=\'\';render()">'+x+'</button>').join('')+'</div>':'')+(east&&g===6&&sub>=0?'<div class="block summary"><b>'+eg[sub]+'</b><p>'+summaries[sub]+'</p></div>':'')+'<div id="body"></div>'
if(mode>=15){area.innerHTML='<div id="body"></div>';list24(mode===15);return}
showSelection()
if(mode===14)hardIntro();else if(mode===13)recall();else if(mode===6){if(atlas==='city')startVisual();else practiceLab();mapBar()}else if(mode===7)ticket();else if(mode>=8)practiceLab();else if (mode >= 5) startVisual()
else if (!mode) notes()
else if (mode === 4 && !review) { errors(); showMistakes(); showTaskErrors() }
else train()
}
const filters=['Все вопросы','Не изучены','Изучены','С ошибками']
function notes(){
$('#body').innerHTML='<div class="heading"><h2>'+(selection.length?'Мои темы':g?groups[g]:'Конспекты')+'</h2><button class="outline" onclick="showFilter=!showFilter;notes()">'+icon(22)+(filter?filters[filter]:'Фильтр')+'</button></div>'+controls28()+(showFilter?'<div class="filters">'+filters.map((t,i)=>'<button class="'+(filter===i?'chosen':'tag')+'" onclick="filter='+i+';showFilter=false;notes()">'+t+'</button>').join('')+'</div>':'')+'<label class="search">'+icon(21)+'<input type="search" aria-label="Поиск" placeholder="Поиск по вопросам и терминам" oninput="search=this.value;renderQuestions()"></label><div id="list"></div>';$('.search input').value=search;if(chosen().some(q=>!done(q.id)))$('.search').insertAdjacentHTML('beforebegin','<button class="primary resume25" onclick="resume25()">К первому неизученному '+icon(19)+'</button>');renderQuestions()}
function renderQuestions(){let s=norm(search.trim()),items=chosen().filter(q=>!s||(/^№?\d+$/.test(s)?q.id===+s.replace('№',''):norm(JSON.stringify([data[q.id-1],east&&depth25[q.id-1],east&&briefBank28[q.id-1],east&&q.facts.map(f=>facts26[f.a])])).includes(s)))
visible28=items;if($('#sprint28'))$('#sprint28').disabled=!items.length;$('#list').innerHTML=items.map((q,j)=>{let i=q.id,o=opened===i;return groupHeading25(items,q,j)+'<div class="item"><div class="row"><button title="'+(done(i)?'Снять отметку':'Отметить изученным')+'" aria-label="Изучено '+i+'" aria-pressed="'+done(i)+'" class="tick '+(done(i)?'done':'')+'" onclick="toggle('+i+')">'+(done(i)?icon(18):'')+'</button><button class="open" aria-expanded="'+o+'" onclick="opened=opened==='+i+'?0:'+i+';renderQuestions()"><b>'+String(i).padStart(2,'0')+'</b><span>'+q.title+(weak(q)?' <span class="weak">Повторить</span>':'')+'</span>'+icon(o?20:19)+'</button></div>'+(o?'<div class="note">'+(brief28?short28(q):note(q))+'<div class="btns">'+(brief28?'<button class="outline" onclick="peek('+i+')">Полный конспект</button>':'')+'<button class="primary" onclick="single('+i+')">Проверить себя · '+q.facts.length+'</button><button class="outline" onclick="toggle('+i+')">'+(done(i)?'Снять отметку':'Изучено')+'</button></div></div>':'')+'</div>'}).join('')||empty()}
function note(q){return '<div class="over25">Главное</div><p>'+q.n+'</p>'+topic25(q)+factsBlock27(q)+related26(q)+'<p class="muted">№ '+q.id+' · '+groups[q.g]+(east?' · Даты без указания эры — до н. э.':'')+'</p>'+more24(q)}
function empty(){return '<div class="block">В этом наборе нет вопросов. <button class="mark" onclick="change(0)">Показать все</button></div>'}
function toggle(i){if(!done(i))dayLog().learned++;state.done=done(i)?state.done.filter(n=>n!==i):[...state.done,i];save();notes()}
function popup(html){$('#detail').innerHTML=html;dlg.showModal()}
function peek(i){let q=qs[i-1];popup('<h2>'+q.title+'</h2>'+note(q))}
function info(){if(!east)return popup('<h2>'+safe(source.title)+'</h2><p>Вопросов в дисциплине — '+qs.length+'</p>');popup('<h2>Об экзамене</h2><p>Для допуска нужны оценки по всем практическим работам. Максимальная оценка — <b>100 баллов</b>.</p><p>92 вопроса идут в порядке утверждённого списка. Названия сокращены. Археологические вопросы также входят в соответствующие региональные разделы.</p><p>Нажми на вопрос, чтобы открыть конспект. Кружок слева отмечает изученное. Для поиска по номеру введи его в строку поиска. '+storageLabel()+'</p><p>Для устного ответа назови время и место, объясни причины, приведи пример из источника и подведи итог. Даты древних царств приблизительны. Для Месопотамии принята средняя хронология.</p><p><b>Материалы</b></p><p>Список преподавателя, таблица ИДВ и презентация «История Древнего царства Египта». Вопросы тренировок составлены по конспектам.</p><p><a href="https://www.ucl.ac.uk/museums-static/digitalegypt/chronology/index.html" target="_blank">UCL · Хронология Египта</a><br><a href="https://resources.metmuseum.org/resources/metpublications/pdf/Guide_to_the_Collections_Ancient_Near_Eastern_Art.pdf" target="_blank">Метрополитен-музей · Древний Восток</a><br><a href="https://www.metmuseum.org/essays/the-achaemenid-persian-empire-550-330-b-c" target="_blank">Метрополитен-музей · Ахемениды</a><br><a href="https://www.harappa.com/answers/how-old-oldest-ancient-indus-writing" target="_blank">Harappa · Индская письменность</a></p>')}
function progress(){popup('<h2>Мой прогресс</h2><p>Изучено '+state.done.length+' из '+qs.length+'. Верных ответов и знакомых карточек — '+state.hits+' из '+state.tries+'.</p><div class="btns"><button class="primary" onclick="dlg.close();tab(4);focusArea()">Ошибки · '+(errorCount())+'</button><button class="outline" onclick="dlg.close();home();filter=1;notes();focusArea()">Не изучены</button></div><div class="stats">'+groups.slice(1).map((x,i)=>{let a=group(i+1);return '<button onclick="dlg.close();mode=0;change('+(i+1)+');focusArea()">'+x+'<span>'+(a.some(weak)?'Повторить · ':'')+a.filter(q=>done(q.id)).length+' / '+a.length+'</span></button>'}).join('')+'</div><p class="muted">'+storageLabel()+'</p>')}
function scrollModes26(){$('#tabs').scrollIntoView({block:'start'})}
function focusArea(){$('.grid').scrollIntoView({block:'start'})}
function record(f,ok,value){activity(f.k,ok,value);state.tries++;if(ok){state.hits++;state.bad=state.bad.filter(x=>x!==f.k)}else if(!bad(f.k))state.bad.push(f.k);save()}
function errors(){let arr=base().flatMap(q=>q.facts).filter(f=>bad(f.k));$('#body').innerHTML='<h2>Повторение ошибок</h2>'+(arr.length?'<div class="btns"><button class="primary" onclick="review=true;train()">Повторить термины · '+arr.length+'</button></div>'+arr.map(f=>'<div class="block"><b>'+f.a+'</b><p>'+f.b+'</p><button class="mark" onclick="peek('+f.id+')">Конспект № '+f.id+'</button></div>').join(''):visualErrors().length||taskErrors().length?'':'<p class="block">Ошибок '+(g?'в разделе ':'')+'пока нет. Здесь появятся неверные ответы и карточки, которые ты отложишь на повторение.</p><div class="btns"><button class="primary" onclick="tab(2)">Начать тест</button>'+(g?'<button class="outline" onclick="tab(4)">Все ошибки</button>':'')+'</div>')}
function factsBlock27(q){
 const split=east&&q.id<=92?q.facts.length-3:q.facts.length
 return q.facts.slice(0,split).map(f=>explain26(f)).join('')+(split<q.facts.length?'<div class="more27"><div class="over25">Ещё три факта для ответа</div>'+q.facts.slice(split).map(f=>'<p><b>'+f.a+'</b> — '+f.b+'.</p>').join('')+'</div>':'')
}
function single(i){mode=2;review=false;render();train(qs[i-1].facts);focusArea()}
function train(custom){
let pool=(review?base():chosen()).flatMap(q=>q.facts).filter(f=>!review||bad(f.k))
deck=adaptive(custom||pool).slice(0,custom||review?Infinity:count);idx=score=0
$('#body').innerHTML='<div class="heading"><h2>'+names[mode]+'</h2><button class="outline" onclick="train('+(custom?'deck':'')+')">Новый набор</button></div>'+(review?'':custom?'<p class="block">'+qs[custom[0].id-1].title+'</p>':'<div class="tools">'+select(filter,filters.map((t,i)=>[i,t]),'filter=+this.value;train()','Статус')+select(count,[5,10,20,999].map(i=>[i,i===999?'Весь набор':i+' шт.']),'count=+this.value;train()','Размер набора')+'</div>')+'<section id="play" aria-live="polite"></section>'
if(!deck.length){if(review){review=false;errors()}else $('#play').innerHTML=empty();return}step()}
function step(){
answered=false
if(idx>=deck.length){$('#play').innerHTML='<div class="block"><h3>Набор завершён</h3><p>'+(mode===1?'Знакомых карточек':'Верно с первой попытки')+' — '+score+' из '+deck.length+'</p></div><div class="btns"><button class="primary" onclick="train(deck)">Ещё раз</button><button class="outline" onclick="tab(4)">Ошибки · '+(errorCount())+'</button><button class="outline" onclick="tab(0)">Конспект</button></div>';consolidate(deck);return}
if(mode===3)return match()
let f=deck[idx],near=group(qs[f.id-1].g).flatMap(q=>q.facts).filter(x=>x.k!==f.k&&x.a!==f.a),answers=[f];for(const x of shuffle(near)){if(answers.length===4)break;if(!answers.some(y=>y.a===x.a||y.b===x.b||east&&accept24(x.a,y.a)))answers.push(x)}answers=shuffle(answers)
$('#play').innerHTML='<div class="heading block"><b>'+(idx+1)+' из '+deck.length+'</b><button onclick="peek('+f.id+')">Конспект № '+f.id+'</button></div>'+(mode===1?'<button class="flash" onclick="flip()"></button><div class="btns" id="rate"></div>':'<h3 style="margin:22px 0">'+f.b+'. Что подходит?</h3>'+answers.map(x=>'<button class="option outline" data-key="'+x.k+'" onclick="answer(this)">'+x.a+'</button>').join('')+'<div id="result"></div>')
if(mode===1)flip(false)
}
function flip(show=true){let f=deck[idx],el=$('.flash');el.innerHTML=(show?f.b:f.a)+'<small>'+(show?'Показать термин':'Показать ответ')+'</small>';el.onclick=()=>flip(!show);$('#rate').innerHTML=show?'<button class="outline" onclick="rate(false)">Повторить</button><button class="primary" onclick="rate(true)">Знаю</button>':''}
function rate(ok){record(deck[idx++],ok);if(ok)score++;step()}
function answer(btn){if(answered)return;answered=true;let f=deck[idx],ok=btn.dataset.key===f.k;record(f,ok,btn.textContent);if(ok)score++
document.querySelectorAll('.option').forEach(b=>{b.disabled=true;if(b.dataset.key===f.k)b.classList.add('correct');else if(b===btn)b.classList.add('wrong')})
$('#result').innerHTML='<div class="block">'+(ok?'Верно! ':'Правильный ответ — ')+ '<b>'+f.a+'</b>.'+explain26(f,all.find(x=>x.k===btn.dataset.key))+'</div><div class="btns"><button class="primary" onclick="idx++;step();document.getElementById(\'play\').scrollIntoView({block:\'start\'})">'+(idx+1===deck.length?'Итоги':'Далее')+'</button></div>';$('#result').scrollIntoView({block:'start'})}
function match(){
 for(let i=idx;i<Math.min(deck.length,idx+4);i++){
 const earlier=deck.slice(idx,i)
 const j=deck.findIndex((f,n)=>n>=i&&!earlier.some(x=>x.a===f.a))
 if(j>i)[deck[i],deck[j]]=[deck[j],deck[i]]
 }
 pairs=deck.slice(idx,idx+(deck.length-idx===5?3:4));solved=[];miss=[];left=right=null;prior=null;let other=shuffle(pairs)
$('#play').innerHTML='<p class="muted">Выбери термин и его значение. Пройдено '+idx+' из '+deck.length+'.</p><div class="pairs">'+pairs.map((x,i)=>'<button class="outline" data-l="'+x.k+'" onclick="pair(this,0)">'+x.a+'</button><button class="outline" data-r="'+other[i].k+'" onclick="pair(this,1)">'+other[i].b+'</button>').join('')+'</div><div id="msg" class="btns"></div>'}
function pair(b,r){
if(prior){prior.forEach(x=>x.classList.remove('wrong'));prior=null}
if(r)right=b;else left=b
document.querySelectorAll('.pairs button').forEach(x=>x.classList.toggle('chosen',x===left||x===right))
$('#msg').innerHTML=''
if(!left||!right)return
let f=pairs.find(x=>x.k===left.dataset.l),ok=f.k===right.dataset.r
if(!miss.includes(f.k))record(f,ok,ok?left.textContent:null)
for(let x of [left,right]){x.classList.remove('chosen');x.classList.add(ok?'correct':'wrong');x.disabled=ok}
if(ok){solved.push(f);if(!miss.includes(f.k))score++;$('#msg').innerHTML='Верно! '+f.a+' — '+f.b}else{miss.push(f.k);prior=[left,right];$('#msg').innerHTML='Эта пара не подходит. '+f.a+' — '+f.b}
left=right=null
if(solved.length===pairs.length)$('#msg').innerHTML='<button class="primary" onclick="idx+=pairs.length;step()">'+(idx+pairs.length===deck.length?'Итоги':'Следующие пары')+'</button>'
}
render()
