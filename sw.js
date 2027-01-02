// Service Worker — إصلاح أوفلاين 2026-12-27 (knight-arena-3d)
const CACHE='knight-arena-3d-v3-envassets';
const CORE=["./","./index.html","./sw.js","./manifest.json","./icon.svg","./icon-192.png","./icon-512.png","./install.js","./assets/glb-char.js","./assets/chars/knight.glb.gz","./assets/chars/barbarian.glb.gz","./assets/chars/rogue.glb.gz","./assets/chars/mage.glb.gz","./assets/chars/orc.glb.gz","./assets/chars/demon.glb.gz","./assets/chars/ghost.glb.gz","./assets/chars/golem.glb.gz","./assets/chars/dragon.glb.gz","./assets/chars/sk-warrior.glb.gz",'./assets/env/banner.glb.gz','./assets/env/catapult.glb.gz','./assets/env/crates.glb.gz','./assets/env/gate.glb.gz','./assets/env/rocks.glb.gz','./assets/env/sword-shield.glb.gz','./assets/env/tower.glb.gz','./models/wall.glb','./models/barrel_large.glb','./models/chest_gold.glb','./models/pillar_decorated.glb','./models/torch_lit.glb'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(CORE.map(u=>c.add(u)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('knight-arena-3d-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const url=new URL(e.request.url);
 if(url.origin!==self.location.origin)return; // خارجي: شبكة فقط، لا نرجع HTML مكان سكريبت
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>{
   const net=fetch(e.request).then(res=>{if(res&&res.ok){const c=res.clone();caches.open(CACHE).then(k=>k.put(e.request,c))}return res}).catch(()=>null);
   if(hit){net.catch(()=>{});return hit}
   return net.then(res=>res||(e.request.mode==='navigate'?caches.match('./index.html'):new Response('',{status:504,statusText:'offline'})));
 }));
});
