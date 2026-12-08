// RZ PokerLab 6.8.0-rc8 RC7 revisão interna 4 — online-first, no authenticated caching.
self.addEventListener('message', e => {if(e.data==='SKIP_WAITING') e.waitUntil(self.skipWaiting());});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r=e.request;
  if(r.method!=='GET'||r.mode!=='navigate'||new URL(r.url).origin!==self.location.origin)return;
  e.respondWith(fetch(r,{cache:'no-store'}).catch(()=>new Response('RZ PokerLab precisa de internet. Reconecte e recarregue a página.',{headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'},status:503})));
});
