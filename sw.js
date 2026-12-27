// Service Worker — إصلاح أوفلاين 2026-12-27 (knight-arena-3d)
const CACHE='knight-arena-3d-fix20261227-v1-6347ad99';
const CORE=["./", "./index.html", "./sw.js", "./manifest.json", "./icon.svg", "./icon-192.png", "./icon-512.png", "./install.js", "./models/knight_character.glb", "./models/sword.glb", "./models/orc.glb", "./models/demon.glb", "./models/ghost_skull.glb", "./models/goleling_evolved.glb", "./models/dragon_evolved.glb", "./models/floor_tile_large.glb", "./models/wall.glb", "./models/pillar_decorated.glb", "./models/torch_lit.glb", "./models/barrel_large.glb", "./models/chest_gold.glb", "./models/coin.glb"];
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
