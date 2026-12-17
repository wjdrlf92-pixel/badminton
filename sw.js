const C='bmt-1',FILES=['./','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bmt-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// 저장된 화면을 바로 보여 주고, 인터넷이 되면 뒤에서 새 버전을 받아 둔다
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const key=e.request.mode==='navigate'?'./':e.request;
  e.respondWith(caches.open(C).then(async c=>{
    const hit=await c.match(key);
    const net=fetch(e.request).then(async r=>{if(r.ok||r.type==='opaque')await c.put(key,r.clone());return r});
    if(hit){e.waitUntil(net.catch(()=>{}));return hit}
    return net}));
});