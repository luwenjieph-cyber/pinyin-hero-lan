'use strict';
// This worker only controls /play/. Never intercept the multiplayer room, a
// join link, a player's storage or an unrelated project sharing this origin.
const root=new URL('./',self.location.href);
const prefix='pinyin-hero-solo:'+root.pathname+':';
const current=prefix+'110-6d3333012cf9f981';
const page=new URL('index.html',root).href;
const core=['index.html','game.html','scene-zh.jpg','scene-en.jpg','scene-es.jpg','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'].map(n=>new URL(n,root).href);
const voices=["en-alt.js", "en-f.js", "en-human.js", "en-m.js", "es-f.js", "es-m.js", "hsk-en-alt-00.js", "hsk-en-alt-01.js", "hsk-en-alt-02.js", "hsk-en-alt-03.js", "hsk-en-alt-04.js", "hsk-en-alt-05.js", "hsk-en-alt-06.js", "hsk-en-alt-07.js", "hsk-en-alt-08.js", "hsk-en-alt-09.js", "hsk-en-alt-10.js", "hsk-en-alt-11.js", "hsk-en-alt-12.js", "hsk-en-alt-13.js", "hsk-en-alt-14.js", "hsk-en-alt-15.js", "hsk-en-alt-16.js", "hsk-en-alt-17.js", "hsk-en-alt-18.js", "hsk-en-alt-19.js", "hsk-en-alt-20.js", "hsk-en-alt-21.js", "hsk-en-f-00.js", "hsk-en-f-01.js", "hsk-en-f-02.js", "hsk-en-f-03.js", "hsk-en-f-04.js", "hsk-en-f-05.js", "hsk-en-f-06.js", "hsk-en-f-07.js", "hsk-en-f-08.js", "hsk-en-f-09.js", "hsk-en-f-10.js", "hsk-en-f-11.js", "hsk-en-f-12.js", "hsk-en-f-13.js", "hsk-en-f-14.js", "hsk-en-f-15.js", "hsk-en-f-16.js", "hsk-en-f-17.js", "hsk-en-f-18.js", "hsk-en-f-19.js", "hsk-en-f-20.js", "hsk-en-f-21.js", "hsk-en-m-00.js", "hsk-en-m-01.js", "hsk-en-m-02.js", "hsk-en-m-03.js", "hsk-en-m-04.js", "hsk-en-m-05.js", "hsk-en-m-06.js", "hsk-en-m-07.js", "hsk-en-m-08.js", "hsk-en-m-09.js", "hsk-en-m-10.js", "hsk-en-m-11.js", "hsk-en-m-12.js", "hsk-en-m-13.js", "hsk-en-m-14.js", "hsk-en-m-15.js", "hsk-en-m-16.js", "hsk-en-m-17.js", "hsk-en-m-18.js", "hsk-en-m-19.js", "hsk-en-m-20.js", "hsk-en-m-21.js", "hsk-es-f-00.js", "hsk-es-f-01.js", "hsk-es-f-02.js", "hsk-es-f-03.js", "hsk-es-f-04.js", "hsk-es-f-05.js", "hsk-es-f-06.js", "hsk-es-f-07.js", "hsk-es-f-08.js", "hsk-es-f-09.js", "hsk-es-f-10.js", "hsk-es-f-11.js", "hsk-es-f-12.js", "hsk-es-f-13.js", "hsk-es-f-14.js", "hsk-es-f-15.js", "hsk-es-f-16.js", "hsk-es-f-17.js", "hsk-es-f-18.js", "hsk-es-f-19.js", "hsk-es-f-20.js", "hsk-es-f-21.js", "hsk-es-m-00.js", "hsk-es-m-01.js", "hsk-es-m-02.js", "hsk-es-m-03.js", "hsk-es-m-04.js", "hsk-es-m-05.js", "hsk-es-m-06.js", "hsk-es-m-07.js", "hsk-es-m-08.js", "hsk-es-m-09.js", "hsk-es-m-10.js", "hsk-es-m-11.js", "hsk-es-m-12.js", "hsk-es-m-13.js", "hsk-es-m-14.js", "hsk-es-m-15.js", "hsk-es-m-16.js", "hsk-es-m-17.js", "hsk-es-m-18.js", "hsk-es-m-19.js", "hsk-es-m-20.js", "hsk-es-m-21.js", "hsk-zh-alt-00.js", "hsk-zh-alt-01.js", "hsk-zh-alt-02.js", "hsk-zh-alt-03.js", "hsk-zh-alt-04.js", "hsk-zh-alt-05.js", "hsk-zh-alt-06.js", "hsk-zh-alt-07.js", "hsk-zh-alt-08.js", "hsk-zh-alt-09.js", "hsk-zh-alt-10.js", "hsk-zh-alt-11.js", "hsk-zh-alt-12.js", "hsk-zh-alt-13.js", "hsk-zh-alt-14.js", "hsk-zh-alt-15.js", "hsk-zh-alt-16.js", "hsk-zh-alt-17.js", "hsk-zh-alt-18.js", "hsk-zh-alt-19.js", "hsk-zh-alt-20.js", "hsk-zh-alt-21.js", "hsk-zh-f-00.js", "hsk-zh-f-01.js", "hsk-zh-f-02.js", "hsk-zh-f-03.js", "hsk-zh-f-04.js", "hsk-zh-f-05.js", "hsk-zh-f-06.js", "hsk-zh-f-07.js", "hsk-zh-f-08.js", "hsk-zh-f-09.js", "hsk-zh-f-10.js", "hsk-zh-f-11.js", "hsk-zh-f-12.js", "hsk-zh-f-13.js", "hsk-zh-f-14.js", "hsk-zh-f-15.js", "hsk-zh-f-16.js", "hsk-zh-f-17.js", "hsk-zh-f-18.js", "hsk-zh-f-19.js", "hsk-zh-f-20.js", "hsk-zh-f-21.js", "hsk-zh-m-00.js", "hsk-zh-m-01.js", "hsk-zh-m-02.js", "hsk-zh-m-03.js", "hsk-zh-m-04.js", "hsk-zh-m-05.js", "hsk-zh-m-06.js", "hsk-zh-m-07.js", "hsk-zh-m-08.js", "hsk-zh-m-09.js", "hsk-zh-m-10.js", "hsk-zh-m-11.js", "hsk-zh-m-12.js", "hsk-zh-m-13.js", "hsk-zh-m-14.js", "hsk-zh-m-15.js", "hsk-zh-m-16.js", "hsk-zh-m-17.js", "hsk-zh-m-18.js", "hsk-zh-m-19.js", "hsk-zh-m-20.js", "hsk-zh-m-21.js", "zh-alt.js", "zh-f.js", "zh-human.js", "zh-m.js"].map(file=>new URL('src/voices/'+file,root).href);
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
    try{resp=await fetch(r,{cache:k===page?'no-cache':'reload'})}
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
