const CACHE='ruokakirja-2-v232-drive-20261225';
const ROOT=new URL('./',self.registration.scope);
const assets=['./','./index.html','./drive-backup.js','./drive-backup.css','./drive-ohje.html','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await cache.addAll(assets.map(path=>new Request(new URL(path,ROOT),{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('ruokakirja-2-')&&key!==CACHE)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname))return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  if(req.mode==='navigate'){
   try{
    const res=await fetch(req,{cache:'no-cache'});
    if(res.ok){await cache.put(new URL('index.html',ROOT),res.clone());return res}
   }catch{}
   return await cache.match(new URL('index.html',ROOT))||Response.error();
  }
  const cached=await cache.match(req);
  if(cached)return cached;
  try{const res=await fetch(req);if(res.ok)await cache.put(req,res.clone());return res}catch{return Response.error()}
 })());
});
