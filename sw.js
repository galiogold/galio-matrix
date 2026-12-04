// Ağ öncelikli: internet varken en son sürüm, yoksa önbellekten (internetsiz) açılır
const C='galio-stl-v100';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png',
  './vendor/three.module.js','./vendor/fflate.js','./vendor/rhino3dm.min.js','./vendor/rhino3dm.wasm',
  './vendor/jsm/controls/TrackballControls.js','./vendor/jsm/loaders/STLLoader.js','./vendor/jsm/utils/BufferGeometryUtils.js','./vendor/jsm/environments/RoomEnvironment.js'];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch',e=>{ const req=e.request; if(req.method!=='GET') return;
  const same=new URL(req.url).origin===self.location.origin;   // kendi dosyalarımızda tarayıcı önbelleğini atla: hep en son sürüm
  e.respondWith((same?fetch(req.url,{cache:'no-store'}):fetch(req)).then(res=>{ try{ const copy=res.clone(); caches.open(C).then(c=>c.put(req,copy)); }catch(_){ } return res; })
    .catch(()=>caches.match(req,{ignoreSearch:true}).then(hit=>hit||caches.match('./index.html')))); });
