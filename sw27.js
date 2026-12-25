const cacheName='istfak-v28-1'
const root=new URL('./',self.location.href)
const assets=['./','index.html','manifest.webmanifest','icon192.png','icon512.png','ur.webp',...['theme.js','style.css','style27.css','data.js','config.js','sdk.js','lessons.js','boot.js','atlas26.js','practice.js','update.js','study.js','hard.js','reader.js','portal27.js','brief28.js','app.js','cloud.js','admin.js'].map(x=>x+'?v=30')]
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(assets))))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||u.origin!==root.origin||!u.pathname.startsWith(root.pathname))return
 const path=u.pathname.slice(root.pathname.length)
 if(e.request.mode==='navigate'&&(path===''||path==='index.html')){
 e.respondWith(fetch(e.request).catch(()=>caches.open(cacheName).then(c=>c.match(new URL('index.html',root).href))));return
 }
 if(!assets.includes(path+u.search)&&!(/^(museum|geo|view)\d+\.webp$/.test(path)&&!u.search))return
 e.respondWith((async()=>{const c=await caches.open(cacheName),hit=await c.match(e.request);if(hit)return hit
 const r=await fetch(e.request);if(r.ok)await c.put(e.request,r.clone()).catch(()=>{});return r})())
})
