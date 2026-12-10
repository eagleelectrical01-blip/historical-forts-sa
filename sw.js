// Forts & Castles of SA – service worker. Bump VERSION when index.html changes.
const VERSION='forts-v4';
const SHELL=['./','index.html','manifest.json','icon-192.png','icon-512.png','forts.json','videos.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return; // Wikipedia, maps, YouTube go straight to network
  // network-first so new forts, videos and app updates appear immediately; cache when offline
  e.respondWith(fetch(e.request).then(r=>{if(r.ok&&!u.pathname.includes('/stem/')){const c=r.clone();caches.open(VERSION).then(x=>x.put(e.request,c))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});
