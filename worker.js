
self.addEventListener('install',event=>{
    event.waitUntil((async()=>{
        const store=await caches.open(version)
        await store.addAll(files.map(path=>new Request(path,{cache:'reload'})))
    })())
})
self.addEventListener('activate',event=>{
    event.waitUntil((async()=>{
        const names=await caches.keys()
        await Promise.all(names.filter(name=>name.startsWith('pediu-shell-')&&name!==version).map(name=>caches.delete(name)))
        await self.clients.claim()
    })())
})
self.addEventListener('fetch',event=>{
    const request=event.request
    const url=new URL(request.url)
    if(request.method!=='GET'||url.origin!==self.location.origin)return
    const path=request.mode==='navigate'&&['/','/index.html'].includes(url.pathname)?'/':url.pathname
    if(!files.includes(path))return
    event.respondWith((async()=>{
        const store=await caches.open(version)
        return await store.match(path)||fetch(request)
    })())
})

