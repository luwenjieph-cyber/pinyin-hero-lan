'use strict';
// This worker only controls /play/. Never intercept the multiplayer room, a
// join link, a player's storage or an unrelated project sharing this origin.
const root=new URL('./',self.location.href);
const prefix='pinyin-hero-solo:'+root.pathname+':';
const current=prefix+'6fc9cfbaaf776a85';
const page=new URL('index.html',root).href;
const core=['index.html','game.html','scene-zh.jpg','scene-en.jpg','scene-es.jpg','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'].map(n=>new URL(n,root).href);
const voices=['zh','en'].map(lang=>new URL('src/voices/'+lang+'-human.js',root).href);
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(current).then(c=>c.addAll(core.map(url=>new Request(url,{cache:'reload',redirect:'error'})))))
});
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==current)await caches.delete(k);
  await self.clients.claim()
})()));
self.addEventListener('fetch',event=>{
  const r=event.request;
  if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin!==root.origin)return;
  if(u.search){
    if(![root.pathname,root.pathname+'game.html',root.pathname+'index.html'].includes(u.pathname))return;
    if([...u.searchParams.keys()].some(x=>!['lang','game'].includes(x)))return;
    u.search='';
  }
  u.hash='';
  const k=u.href===root.href?page:u.href;
  if(!core.includes(k)&&!voices.includes(k))return;
  event.respondWith((async()=>{
    const cache=await caches.open(current).catch(()=>null);
    const cached=await cache?.match(k);
    if(cached&&k!==page)return cached;
    let resp;
    try{resp=await fetch(r,{cache:k===page?'no-cache':'default'})}
    catch(err){if(cached)return cached;throw err}
    if(cached&&resp.status>=500)return cached;
    if(cache&&resp.ok&&resp.status===200&&!resp.redirected&&resp.type==='basic'&&
       (k!==page||/^text\/html\b/i.test(resp.headers.get('Content-Type')||''))){
      const copy=resp.clone();
      event.waitUntil(cache.put(k,copy).catch(()=>{}))
    }
    return resp
  })())
});
