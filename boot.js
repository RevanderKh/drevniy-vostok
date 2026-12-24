const readLocal=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}
const writeLocal=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{document.getElementById('status').textContent='Хранилище браузера недоступно'}}
const safe=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const catalog=readLocal('eastCatalog',[]),activeCourse=catalog.find(c=>c.code===readLocal('eastCourse','east'))||catalog.find(c=>c.code==='east')
const code=activeCourse?.code||'east',east=code==='east',source=activeCourse?.content
const suffix=east?'':':'+code, cfg=window.eastConfig
const cloud=cfg.url&&/^sb_publishable_/.test(cfg.key)?window.eastClient(cfg.url,cfg.key,{auth:{storageKey:'east-session-v2',detectSessionInUrl:true}}):null
let owner='',profile=null,connected=false,accountKey=()=>owner?':'+owner:''
const storeName=()=> 'east92'+suffix+accountKey(),selectionKey=()=> 'eastSelection'+suffix+accountKey()
const freshState=()=>({done:[],bad:[],tries:0,hits:0,days:{},memory:{},missedVisuals:[],missedTasks:[],awards:{}})
function loadState(){return {...freshState(),...readLocal(storeName(),{})}}
if(source){
  data.splice(0,data.length,...source.rows.map(([title,n,g,...facts])=>[title,n,...facts].map(safe)))
  document.querySelector('h1').textContent=source.title
  document.title=source.title+' · ИстФак'
}
if(east&&source?.workshop){
 workshop.splice(0,workshop.length,...[...source.workshop,...extraPractice.filter(a=>!source.workshop.some(b=>a.k===b.k))].map(t=>({...t,k:safe(t.k),id:+t.id,type:+t.type,title:safe(t.title),items:t.items.map(safe),why:safe(t.why)})))
}

if(east&&(!source||activeCourse.rev<8)) additions27.forEach((items,i)=>{if(data[i]&&data[i].length<7)data[i].push(...items)})
