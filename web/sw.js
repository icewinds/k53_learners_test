/* Keeps a full copy of the app on the phone so that it works without internet. build-site.sh fills in the two lines below. */
const VERSION='__VERSION__';
const FILES=__FILES__;
self.addEventListener('install',e=>e.waitUntil(caches.open('k53-'+VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('k53-')&&x!=='k53-'+VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||e.request.url.endsWith('.apk'))return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
