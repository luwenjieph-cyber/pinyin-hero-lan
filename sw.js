'use strict';
// Share no cache entries with single-player, other apps on the same host,
// room signaling or pairing links. A fragment never becomes a storage key.
const root=new URL('./',self.location.href);
const prefix='pinyin-hero-lan:'+root.pathname+':';
const current=prefix+'v1';
const files=['index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
const urls=files.map(path=>new URL(path,root).href);
const home=urls[0];

self.addEventListener('install',event=>{
  // Finish the first offline copy before taking control. An incomplete
  // update leaves the previous worker and its cache intact.
  event.waitUntil(caches.open(current).then(cache=>cache.addAll(
    urls.map(url=>new Request(url,{cache:'reload',redirect:'error'}))
  )))
});

self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    for(const key of await caches.keys()){
      if(key.startsWith(prefix)&&key!==current)await caches.delete(key)
    }
    await self.clients.claim()
  })())
});

self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.origin!==root.origin||url.search)return;
  url.hash='';
  const key=url.href===root.href?home:url.href;
  if(!urls.includes(key))return;

  // Always check the network for a new build, even if sw.js has not
  // changed. Never navigate or reload a running match from this worker.
  event.respondWith((async()=>{
    const cache=await caches.open(current).catch(()=>null);
    let response;
    try{
      response=await fetch(req,{cache:'no-cache'});
    }catch(error){
      const backup=await cache?.match(key);
      if(backup)return backup;
      throw error
    }
    if(response.status>=500)return await cache?.match(key)||response;
    const html=key===home;
    if(cache&&response.status===200&&!response.redirected&&response.type==='basic'&&
       (!html||/^text\/html\b/i.test(response.headers.get('Content-Type')||''))){
      await cache.put(key,response.clone()).catch(()=>{})
    }
    return response
  })())
});
