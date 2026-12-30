const CACHE='spark-40178709';
const SHELL=['./','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./packs/catalog.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET'||new URL(r.url).origin!==location.origin) return;
  /* the app shell is cached as './' only: Cloudflare redirects /index.html to /, and a redirected response can't answer a navigation */
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{if(res.ok&&r.url.split(/[?#]/)[0]===self.registration.scope){const c=res.clone();caches.open(CACHE).then(x=>x.put('./',c))}return res}).catch(()=>caches.match('./')));return}
  e.respondWith(caches.match(r).then(hit=>{const net=fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c))}return res}).catch(()=>hit);return hit||net}));
});
