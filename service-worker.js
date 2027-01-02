const CACHE='inside-the-womb-v11';
const FILES=['./','./index.html','./styles.css','./app.js','./viewer.js','./manifest.webmanifest','./assets/icon.svg','./assets/models/stage20-repaired-nih3d.glb','./assets/fetal-anatomy/13-weeks/13weeks_bone.glb','./assets/fetal-anatomy/13-weeks/13weeks_cartilage.glb','https://cdn.jsdelivr.net/npm/three@0.172.0/build/three.module.js','https://cdn.jsdelivr.net/npm/three@0.172.0/examples/jsm/controls/OrbitControls.js','https://cdn.jsdelivr.net/npm/three@0.172.0/examples/jsm/loaders/GLTFLoader.js','https://cdn.jsdelivr.net/npm/three@0.172.0/examples/jsm/libs/meshopt_decoder.module.js'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await Promise.allSettled(FILES.map(url=>cache.add(url)));await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const req=event.request;if(req.method!=='GET')return;
 const url=new URL(req.url);
 if(url.origin!==self.location.origin&&url.origin!=='https://cdn.jsdelivr.net')return;
 event.respondWith((async()=>{
  const cached=await caches.match(req);
  if(cached)return cached;
  try{const response=await fetch(req);if(response.ok){const cache=await caches.open(CACHE);cache.put(req,response.clone()).catch(()=>{});}return response;}
  catch(error){if(req.mode==='navigate')return caches.match('./index.html');throw error;}
 })());
});
