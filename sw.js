// Network first: players always get the latest version; the saved copy is only for when there is no internet.
const C='dahna';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||!r.url.startsWith(self.registration.scope))return;
 e.respondWith(fetch(r,r.mode=='navigate'?{cache:'no-cache'}:{}).then(a=>{if(a.status==200){const b=a.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,b)))}return a}).catch(()=>caches.match(r,{ignoreSearch:true})))});
