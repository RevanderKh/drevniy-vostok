from playwright.sync_api import sync_playwright
from pathlib import Path
import json
c=json.loads(open('seed.sql').read().split('$course$')[1])
pw=sync_playwright().start()
b=pw.chromium.launch(executable_path=('/tmp/chromium' if Path('/tmp/chromium').exists() else None),args=['--no-sandbox','--disable-gpu'])
p=b.new_page(viewport={'width':1280,'height':900})
p.route('https://**',lambda r:r.abort())
err=[]
p.on('pageerror',lambda e:err.append(str(e)))
p.goto(Path('index.html').resolve().as_uri())
ev=p.evaluate
def shot(n):
 p.screenshot(path='/tmp/'+n+'.jpg',quality=78)
def mobile(w=390):
 p.set_viewport_size({'width':w,'height':844})
print(err,ev('document.body.innerText.slice(0,240)'))
for cache in [False,True]:
 if cache:
  ev('(c)=>localStorage.setItem("eastCatalog",JSON.stringify([{code:"east",content:c,rev:7}]))',c);p.reload()
 print('cache',cache,ev('!!source'))
 print(ev("""()=>[all.filter(f=>!explain26(f).includes(facts26[f.a])).length,qs.filter(q=>!q.facts.every(f=>note(q).includes(facts26[f.a]))).length,workshop.filter(t=>t.why===qs[t.id-1].n).length,bank24.filter(t=>!sdo26(t)).length,workshop.length,new Set(workshop.map(t=>t.k)).size]"""))
 for width in [320,390,1280]:
  mobile(width)
  print(width,ev("""()=>{let over=[];for(let i=0;i<17;i++){tab(i);if(document.documentElement.scrollWidth>innerWidth+1)over.push(i)}return over}"""))
 ev("""()=>{tab(2);train(all);for(let f of deck){let b=[...document.querySelectorAll('#play [data-key]')].find(x=>x.dataset.key===f.k);b.click();if(!$('#result').innerText.includes(facts26[f.a]))throw Error(f.a);$('#result button').click()}}""")
 ev("""()=>{for(const t of workshop){practiceLab([t],true);if(t.type===8){for(let v of t.items)[...document.querySelectorAll('#lab [data-opt]')].find(el=>el.innerText===v).click();$('#verify').click()}else [...document.querySelectorAll('#lab [data-opt]')].find(el=>el.innerText===t.items[0]).click();if(!$('#check .correct'))throw Error(t.k)}}""")
 ev("""()=>{tab(6);$('#choices button').click();$('#advance').click();if(!$('.strands'))throw Error('map');guide26();$('#find26').value='Манефон';$('#find26').oninput();if(!$('#found26').textContent.toLowerCase().includes('нулевую'))throw Error('search');dlg.close();tab(15);$('#start24').click();while($('#next24')){if($('.exam24 .correct'))throw Error('leak');$('#next24').click()}$('#send24').click();$('#exit24').click()}""")
 print('photos',ev("""async()=>await Promise.all(museum.map(async m=>{let i=new Image;i.src=m.src;await i.decode();return i.naturalWidth}))"""))
 ev("$('#appearanceButton').click()")
 p.locator('[value=dark]').check();p.select_option('[data-pref=accent]','iris');p.select_option('[data-pref=size]','xl');p.select_option('[data-pref=layout]','compact')
 p.reload()
 print(ev('[document.documentElement.dataset.theme,document.documentElement.dataset.size,document.documentElement.dataset.accent,state.hits]'),err)
b.close()
assert not err,err
