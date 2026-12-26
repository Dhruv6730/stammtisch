// Opens at once from the saved copy and fetches the newest version for next time.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;
 const fresh=fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok)await(await caches.open('stammtisch')).put(e.request,r.clone());return r});
 e.waitUntil(fresh.catch(()=>{}));
 e.respondWith(caches.open('stammtisch').then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fresh))});
