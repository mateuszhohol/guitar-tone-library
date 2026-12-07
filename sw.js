const cache='gtl-shell-v10'
const files=['./','./index.html','./connections.html','./style.css','./app.js','./pedal.js','./soran.svg','./wiring-gear.svg','./manifest.webmanifest','./192.png','./512.png',...['en','pl','amp','songs','boards','panels','matches','shredmaster','flashback2','halloffame2','soran','rig'].map(x=>'./data/'+x+'.json')]
self.oninstall=e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(files.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(Promise.all([self.clients.claim(),caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('gtl-shell-')&&k!==cache).map(k=>caches.delete(k))))]))
self.onfetch=e=>{if(e.request.method==='GET')e.respondWith(caches.open(cache).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))}
