// Works with no network: try the network first, use the saved copy when it fails.
const C='ws-4',F=['index.html','app.js','data.js','pic.js','alive.js','alive.css','serve.js','ui.js','money.js','icons.js','base.css','style.css','icon.svg','instrument-sans.woff2','naira-400-instrument-sans.woff2','naira-700-instrument-sans.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.split('-')[0]===C.split('-')[0]).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const q=r.clone();caches.open(C).then(c=>c.put(e.request,q))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())))});
