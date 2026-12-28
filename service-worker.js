const CACHE='inside-the-womb-v2';
const MODEL_URL='https://cdn.mint.gg/owned-artifacts/41b7dd0ea42448bc58485a89620041f50ddfbf76fac1d74daab99f3e4b877117';
const VIEWER_URL='https://cdn.jsdelivr.net/npm/@google/model-viewer@4.4.0/dist/model-viewer.min.js';
const FILES=['./','./index.html','./styles.css','./app.js','./manifest.webmanifest','./assets/icon.svg'];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await cache.addAll(FILES);
 // Cache the licensed GLB and viewer when online so the 3D experience can
 // continue offline after the first successful installation.
 const assets=await Promise.allSettled([
  fetch(new Request(MODEL_URL,{mode:'no-cors'})),
  fetch(VIEWER_URL)
 ]);
 if(assets[0].status==='fulfilled'&&(assets[0].value.type==='opaque'||assets[0].value.ok)) await cache.put(MODEL_URL,assets[0].value);
 if(assets[1].status==='fulfilled'&&assets[1].value.ok) await cache.put(VIEWER_URL,assets[1].value);
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=event.request.url;
 if(url===MODEL_URL||url===VIEWER_URL){
  event.respondWith(caches.match(url).then(hit=>hit||fetch(event.request).then(response=>{const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(url,copy));return response})));
  return;
 }
 if(new URL(url).origin!==self.location.origin)return;
 event.respondWith(caches.match(event.request).then(hit=>hit||fetch(event.request).then(response=>{const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));return response}).catch(()=>caches.match('./index.html'))));
});