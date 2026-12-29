// keeps the app opening without a connection. Never touches the owner's data.
const V='jod-2771085085',SHELL=['./','manifest.webmanifest','ios.webmanifest','icon-192.png','icon-512.png','icon-maskable.png','apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('jod-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  if(e.request.mode==='navigate')return e.respondWith((async()=>{const c=await caches.open(V),old=await c.match('./');const net=fetch(u.pathname,{cache:'no-cache'}).then(r=>{if(r.ok)c.put('./',r.clone());return r});
    if(!old)return net;return Promise.race([net.catch(()=>old),new Promise(k=>setTimeout(()=>k(old.clone()),2500))])})());
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
