const version="pediu-shell-b469e2bbbde734a4"
const files=[
  "/",
  "/app.css",
  "/app.js",
  "/credits.txt",
  "/delivery.css",
  "/delivery.js",
  "/fonts/outfit.woff2",
  "/fonts/plus-jakarta-sans.woff2",
  "/icons/icon-180.png",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/maskable-512.png",
  "/install.js",
  "/manifest.webmanifest",
  "/mark.svg",
  "/photos/b0.jpg",
  "/photos/b10.jpg",
  "/photos/b3.jpg",
  "/photos/b4.jpg",
  "/photos/b6.jpg",
  "/photos/b8.jpg",
  "/photos/b9.jpg",
  "/photos/d0.jpg",
  "/photos/d1.jpg",
  "/photos/d2.jpg",
  "/photos/d3.jpg",
  "/photos/d4.jpg",
  "/photos/d5.jpg",
  "/photos/f0.jpg",
  "/photos/f2.jpg",
  "/photos/h0.jpg",
  "/photos/h1.jpg",
  "/photos/h4.jpg",
  "/photos/p1.jpg",
  "/photos/p4.jpg",
  "/photos/p5.jpg",
  "/photos/s0.jpg",
  "/photos/s1.jpg",
  "/photos/s2.jpg",
  "/photos/s3.jpg",
  "/photos/s4.jpg",
  "/photos/s5.jpg",
  "/photos/zas0.jpg",
  "/photos/zas1.jpg",
  "/photos/zas2.jpg",
  "/photos/zas4.jpg",
  "/photos/zcf0.jpg",
  "/photos/zcf1.jpg",
  "/photos/zcf3.jpg",
  "/photos/zcf4.jpg",
  "/photos/zcf5.jpg",
  "/photos/zcf6.jpg",
  "/photos/zcf7.jpg",
  "/photos/zdr0.jpg",
  "/photos/zdr2.jpg",
  "/photos/zdr3.jpg",
  "/photos/zdr4.jpg",
  "/photos/zdr6.jpg",
  "/photos/zdr7.jpg",
  "/photos/zgr0.jpg",
  "/photos/zgr1.jpg",
  "/photos/zgr2.jpg",
  "/photos/zgr3.jpg",
  "/photos/zgr4.jpg",
  "/photos/zgr7.jpg",
  "/photos/zmx0.jpg",
  "/photos/zmx1.jpg",
  "/photos/zmx2.jpg",
  "/photos/zmx4.jpg",
  "/photos/zmx5.jpg",
  "/photos/zmx6.jpg",
  "/photos/zpa0.jpg",
  "/photos/zpa1.jpg",
  "/photos/zpa2.jpg",
  "/photos/zpa3.jpg",
  "/photos/zpa4.jpg",
  "/photos/zpa5.jpg",
  "/photos/zpa6.jpg",
  "/qrcode.js"
]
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
