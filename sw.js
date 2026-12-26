const C='b5note-v2';
const CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','https://cdnjs.cloudflare.com/ajax/libs/mathjax/3.2.2/es5/tex-svg.js','https://fonts.googleapis.com/css2?family=LXGW+WenKai+TC&display=swap'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.allSettled(CORE.map(u=>c.add(u)))))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith('http')||r.url.startsWith('https://api.github.com/'))return;
  const put=res=>{if(res.ok||res.type==='opaque'){const copy=res.clone();caches.open(C).then(c=>c.put(r,copy))}return res};
  // 自己的檔案先抓網路（更新才看得到），外部字型與元件先用快取
  if(new URL(r.url).origin===location.origin)e.respondWith(fetch(r).then(put).catch(()=>caches.match(r,{ignoreSearch:true})));
  else e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(put)));
});
