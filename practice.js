const museum = [...photos26,
  {
    "k": "art0",
    "ids": [
      28,
      27,
      83,
      24,
      25
    ],
    "name": "Ворота Иштар",
    "why": "Синие глазурованные кирпичи и рельефы быков и драконов украшают вход в Вавилон. На фото реконструкция в Берлине.",
    "author": "LBM1948",
    "lic": "by-sa/4.0",
    "src": "museum0.webp",
    "url": "https://commons.wikimedia.org/wiki/File:Berl%C3%ADn%2C_Museo_de_P%C3%A9rgamo_05.jpg"
  },
  {
    "k": "art1",
    "ids": [
      81,
      12,
      13,
      14
    ],
    "name": "Штандарт Ура",
    "why": "На «мирной» стороне Штандарта Ура внизу ведут животных и несут припасы, а наверху идёт пир. Фигуры выложены мозаикой на синем фоне.",
    "author": "Denis Bourez",
    "lic": "by/2.0",
    "src": "view30.webp",
    "url": "https://commons.wikimedia.org/wiki/File:Denis_Bourez_-_British_Museum%2C_London_%288747049029%29_%282%29.jpg"
  },
  {
    "k": "art2",
    "ids": [
      17,
      14,
      81,
      18
    ],
    "name": "Зиккурат Ура",
    "why": "Три лестницы сходятся перед верхней площадкой храмовой башни бога Нанны.",
    "author": "Tla2006",
    "lic": "PD",
    "src": "museum2.webp",
    "url": "https://commons.wikimedia.org/wiki/File:Ziggarat_of_Ur_001.jpg"
  },
  {
    "k": "art6",
    "ids": [
      33,
      42,
      44,
      84
    ],
    "name": "Пирамида Джосера",
    "why": "Шесть ступеней отличают царскую гробницу в Саккаре от гладких граней пирамид Гизы.",
    "author": "Olaf Tausch",
    "lic": "by/3.0",
    "src": "museum6.webp",
    "url": "https://commons.wikimedia.org/wiki/File:Sakkara_01.jpg"
  },
  {
    "k": "art7",
    "ids": [
      77,
      89,
      76,
      74
    ],
    "name": "Терракотовая армия",
    "why": "Ряды глиняных воинов охраняли погребальный комплекс Цинь Шихуанди близ Сианя.",
    "author": "Gremelm",
    "lic": "by-sa/3.0",
    "src": "museum7.webp",
    "url": "https://commons.wikimedia.org/wiki/File:01_terracottawarriorsgroup.jpg"
  },
  {
    "k": "art11",
    "ids": [
      37,
      41,
      42,
      84,
      35
    ],
    "name": "Маска Тутанхамона",
    "why": "Золотая погребальная маска с полосатым платком и царской бородой происходит из гробницы KV62.",
    "author": "Roland Unger",
    "lic": "by-sa/3.0",
    "src": "museum11.webp",
    "url": "https://commons.wikimedia.org/wiki/File:CairoEgMuseumTaaMaskMostlyPhotographed.jpg"
  },
  {
    "k": "art13",
    "ids": [
      52,
      53,
      80
    ],
    "name": "Львиные ворота Хаттусы",
    "why": "Два каменных льва по сторонам прохода охраняли вход в хеттскую столицу.",
    "author": "Carole Raddato",
    "lic": "by-sa/2.0",
    "src": "museum13.webp",
    "url": "https://commons.wikimedia.org/wiki/File:Lion_Gate%2C_Hattusa_13_%28cropped%29.jpg"
  },
  {
    "k": "art14",
    "ids": [
      70,
      71,
      88
    ],
    "name": "Большая купальня Мохенджо-Даро",
    "why": "Прямоугольный кирпичный бассейн со ступенями и гидроизоляцией относится к зрелой Индской цивилизации.",
    "author": "M.Imran",
    "lic": "sa/1.0",
    "src": "museum14.webp",
    "url": "https://commons.wikimedia.org/wiki/File:Mohenjodaro_Sindh.jpeg"
  }
];
let selection = []
try { selection = readLocal(selectionKey(),[]) } catch {}
const maps = [
  [23,44,33,18,'Передняя Азия'],
  [59,45,68,35,'Южная и Восточная Азия'],
  [28,33,11,10,'Нил и Левант'],
  [38,38,12,10,'Междуречье']
]
const cities = [
 [0,34.62,40.02,'Хаттуса','Внутри Малой Азии, к югу от Чёрного моря.',52,53,80],
 [0,43.34,38.5,'Тушпа','Восточный берег озера Ван, центр Урарту.',54,55,79],
 [0,28.04,38.49,'Сарды','Столица Лидии на западе Малой Азии.',50,57,61],
 [0,48.33,30.54,'Сузы','Важный центр Элама к востоку от Тигра.',48,59,86],
 [0,48.51,34.8,'Экбатаны','Центр Мидии в Загросе, район современного Хамадана.',49,57],
 [0,52.89,29.94,'Персеполь','Царская резиденция к северу от Персидского залива.',56,57,59,86],
 [0,35.65,35.6,'Угарит','Сирийский порт на восточном берегу Средиземного моря.',7,29,66],
 [0,32.14,36.57,'Анемурий','Севернее Кипра, на южном побережье Малой Азии.',69],
 [1,68.14,27.33,'Мохенджо-Даро','Нижнее течение Инда, к юго-западу от Хараппы.',70,71,88],
 [1,72.86,30.63,'Хараппа','Пенджаб, вблизи старого русла Рави.',70,71,72,88],
 [1,77.74,23.48,'Санчи','Центральная Индия, буддийские ступы к северу от Нармады.',73,88],
 [1,85.14,25.61,'Паталипутра','Столица Маурьев на Ганге, в районе Патны.',70,73],
 [1,114.32,36.13,'Иньсюй','Поздняя столица Шан у Аньяна к северу от Хуанхэ.',74,75,89],
 [1,108.9,34.26,'Чанъань','Долина Вэй, район Сианя. Столица Западной Хань.',77,78,89],
 [2,29.91,31.2,'Александрия','Средиземноморское побережье у западного края дельты Нила.',46,47,67,85],
 [2,31.25,29.85,'Мемфис','У южной вершины дельты Нила, рядом с Саккарой.',30,32,33,40,45,84],
 [2,32.65,25.72,'Фивы','Верхний Египет, район Луксора и Карнака.',34,35,36,41,42,45],
 [2,30.9,27.65,'Ахетатон','Средний Египет, восточный берег Нила у Амарны.',37,42],
 [2,32.9,24.09,'Асуан','У первого порога Нила, на пути в Нубию.',38,43,44],
 [2,35.23,31.78,'Иерусалим','Иудейское нагорье к западу от Мёртвого моря.',64,65,87,23],
 [2,35.19,33.27,'Тир','Финикийский порт на побережье к северу от Акко.',62,63,67,92],
 [3,43.15,36.36,'Ниневия','Восточный берег Тигра напротив современного Мосула.',19,20,23,82],
 [3,43.26,35.46,'Ашшур','Западный берег Тигра южнее Ниневии.',19,20,21,22],
 [3,40.89,34.55,'Мари','Среднее течение Евфрата у современной границы Сирии и Ирака.',15,26,24],
 [3,44.42,32.54,'Вавилон','На Евфрате, севернее Урука и Ура.',24,25,26,27,28,83,16,67],
 [3,45.64,31.32,'Урук','Южное Междуречье, к северо-западу от Ура.',8,11,12,13,14,81],
 [3,46.1,30.96,'Ур','Юг Междуречья, рядом с древним руслом Евфрата.',12,13,14,16,17,18,81],
 [3,46.41,31.41,'Лагаш','Древний город к востоку от Урука, ближе к Тигру.',13,14,18,81]
].map(([region,x,y,name,why,...ids])=>{
 const [west,north,width,height]=maps[region]
 return {k:'city'+name,region,name,why,ids,x:100*(x-west)/width,y:100*(north-y)/height}
})
function showSelection(){
 const button=document.createElement('button')
 button.className='outline pick'
 button.textContent=selection.length?'Мои темы · '+selection.length:'Выбрать темы'
 button.onclick=chooseTopics
 area.prepend(button)
}
function chooseTopics(){
 const ids=new Set(selection.length?selection:g?base().map(q=>q.id):[])
 popup('<h2>Выбор тем</h2><p>Отметь разделы или отдельные вопросы.</p><div id="topics"></div><div class="btns"><button id="apply" class="primary"></button><button class="outline" id="reset">Все вопросы · '+qs.length+'</button><button id="clear" class="outline">Снять выбор</button></div>')
 const box=$('#topics')
 const update=()=>{
   box.querySelectorAll('input').forEach(input=>{
     const list=input.value.split(',').map(Number)
     input.checked=list.every(id=>ids.has(id))
     input.indeterminate=!input.checked&&list.some(id=>ids.has(id))
   })
   $('#apply').textContent='Применить · '+ids.size
   $('#apply').disabled=!ids.size
 }
 for(let i=1;i<groups.length;i++){
   const items=group(i)
   box.insertAdjacentHTML('beforeend',`<section><label><input type="checkbox" value="${items.map(q=>q.id)}"> <b>${groups[i]}</b></label><details><summary>Вопросы · ${items.length}</summary>${items.map(q=>`<label><input type="checkbox" value="${q.id}">${q.id}. ${q.title}</label>`).join('')}</details></section>`)
 }
 box.onchange=({target})=>{
   for(const id of target.value.split(',').map(Number)) target.checked?ids.add(id):ids.delete(id)
   update()
 }
 $('#clear').onclick=()=>{ids.clear();update()}
 $('#reset').onclick=()=>{dlg.close();change(0)}
 $('#apply').onclick=()=>{
   selection=[...ids];g=filter=opened=0;sub=-1;search='';review=false;dlg.close();render()
 }
 update()
}
const visuals=[...museum,...cities]
const visualMistakes=()=>state.missedVisuals||[]
const visualWeak=q=>east&&visuals.some(v=>visualMistakes().includes(v.k)&&v.ids.includes(q.id))
const visualErrors=()=>visuals.filter(v=>visualMistakes().includes(v.k)&&base().some(q=>v.ids.includes(q.id)))
function showMistakes(){
 const arr=visualErrors()
 if(!arr.length)return
 const btn=document.createElement('button')
 btn.className='primary block'
 btn.textContent='Повторить памятники и карты · '+arr.length
 btn.onclick=()=>startVisual(arr)
 $('#body').prepend(btn)
}
function credit(v){
 const lic=v.lic.includes('/')?`<a target="_blank" href="https://creativecommons.org/licenses/${v.lic}/">CC ${v.lic.toUpperCase()}</a>`:v.lic
 return `<a href="${v.url}" target="_blank">${v.author}</a> · ${lic}`
}
function startVisual(retry,finish=false){
 const pool=retry|| (mode===5?museum:cities).filter(v=>chosen().some(q=>v.ids.includes(q.id)))
 const body=$('#body')
 if(!pool.length){
   body.innerHTML='<h2>'+names[mode]+'</h2><p class="block">Для выбранных тем и фильтра пока нет таких заданий.</p><div class="btns"><button class="primary" onclick="change(0)">Все разделы</button><button class="outline" onclick="chooseTopics()">Выбрать темы</button></div>'
   return
 }
 const tasks=adaptive(pool).slice(0,retry?pool.length:count)
 let position=0,points=0
 function ask(){
   const target=tasks[position]
   if(!target){
     body.innerHTML=`<h2>Результат · ${points} из ${tasks.length}</h2><div class="btns"><button class="primary" onclick="render()">${retry?'К ошибкам':'Новый набор'}</button><button class="outline" onclick="tab(4)">Ошибки</button></div>`
     if(!finish)consolidate(tasks,"visual")
     return
   }
   const photo=!!target.src
   const reverse=photo&&position%2===1
   const choices=[target]
   const possible=photo?museum:cities.filter(v=>v.region===target.region)
   for(const v of shuffle(possible)){
     if(v===target||choices.length===4)continue
     if(photo&&/^snap[0-4]$/.test(v.k)&&choices.some(m=>/^snap[0-4]$/.test(m.k)))continue
     if(photo||choices.every(o=>Math.hypot((o.x-v.x)*1.5,o.y-v.y)>17))choices.push(v)
   }
   const list=shuffle(choices)
   const title=photo?(reverse?'Что изображено на снимке?':'Найди объект «'+target.name+'»'):'Где находится '+target.name+'?'
   body.innerHTML=`<div class="heading"><b>${position+1} из ${tasks.length}</b><button class="outline" onclick="render()">${retry?'К ошибкам':'Новый набор'}</button></div>
   <div class="bar"><i style="width:${100*position/tasks.length}%"></i></div><h2 class="prompt">${title}</h2>
   ${reverse?'<img class="single" alt="Музейный объект" src="'+target.src+'">':''}
   ${photo?'':'<p class="muted">'+maps[target.region][4]+' · Север вверху. Выбери точку на карте.</p>'}
   <div id="choices" class="${photo?(reverse?'texts':'gallery'):'atlas'}"></div>
   ${photo?'<div class="btns previews26">'+(reverse?[target]:list).map((m,i)=>`<button class="outline" onclick="zoom26('${m.k}')">⤢ ${reverse?'Увеличить':'№ '+(i+1)}</button>`).join('')+'</div>':''}
   <div id="feedback" aria-live="polite"></div>
   <details class="credits"><summary>${photo?'Авторы снимков':'Основа карты'}</summary>${photo?(reverse?[target]:list).map(credit).join('<br>')+'<p>Wikimedia Commons · уменьшенные копии WebP</p>':'Natural Earth, 1:50 млн. Береговая линия и русла рек современные. Положение древних городов приблизительное.'}</details>`
   const container=$('#choices')
   if(!photo)container.style.backgroundImage='url(geo'+target.region+'.webp)'
   list.forEach((v,i)=>{
     const btn=document.createElement('button')
     btn.className='outline'
     btn.ariaLabel=reverse?v.name:'Вариант '+(i+1)
     if(!photo){
       btn.style.left=v.x+'%';btn.style.top=v.y+'%';btn.textContent=i+1
     }else btn.innerHTML=reverse?v.name:`<img alt="Вариант ${i+1}" src="${v.src}"><span>${i+1}</span>`
     btn.onclick=()=>{
       const ok=v===target
       if(ok)points++
       state.missedVisuals=visualMistakes().filter(k=>k!==target.k)
       if(!ok)state.missedVisuals.push(target.k)
       activity(target.k,ok,v.name);state.tries++;if(ok)state.hits++
       save()
       Array.from(container.children).forEach((el,j)=>{
         el.disabled=true
         if(list[j]===target)el.classList.add('correct')
         else if(el===btn)el.classList.add('wrong')
       })
       const q=base().find(q=>target.ids.includes(q.id))
       $('#feedback').innerHTML=`<div class="block ${ok?'correct':'wrong'}"><b>${ok?'Верно!':'Выбрано — '+v.name+'.'} ${reverse?'':('№ '+(list.indexOf(target)+1)+' · ')}${target.name}</b><p>${target.why}</p></div><div class="btns"><button id="advance" class="primary">${position+1===tasks.length?'Итоги':'Далее'}</button><button class="outline" onclick="peek(${q.id})">Конспект № ${q.id}</button></div>`
       $('#advance').onclick=()=>{position++;ask();focusArea()}
       $('#feedback').scrollIntoView({block:'nearest'})
     }
     container.append(btn)
   })
 }
 ask()
}
if(east&&source){
 for(const [items,remote] of [[museum,source.museum],[cities,source.cities]]){
  for(const item of items){
   const record=remote?.find(v=>v.k===item.k)
   if(record){item.name=safe(record.name);item.why=safe(record.why)}
  }
 }
}
