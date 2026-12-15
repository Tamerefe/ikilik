self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()))
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))
self.addEventListener('push',event=>{
 let msg={}
 try{msg=event.data?.json()||{}}catch{}
 event.waitUntil(self.registration.showNotification(msg.title||'İkilik ♥',{
  body:msg.body||'Tribünde yeni bir gelişme var.',
  icon:new URL('icon-192.png',self.registration.scope).href,
  tag:msg.tag||'ikilik',lang:'tr'
 }))
})
self.addEventListener('notificationclick',event=>{
 event.notification.close()
 event.waitUntil((async()=>{
  const root=self.registration.scope
  const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true})
  const existing=windows.find(c=>c.url.startsWith(root))
  return existing?existing.focus():self.clients.openWindow(root)
 })())
})
