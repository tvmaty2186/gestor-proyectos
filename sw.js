/* Sirve los archivos adjuntos guardados en este navegador (rutas …/_blob/ID) */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(u.origin!==location.origin||!u.pathname.includes('/_blob/'))return;
  e.respondWith((async()=>{
    const c=await caches.open('gp-archivos');
    const id=u.pathname.split('/_blob/')[1];
    const r=await c.match(self.registration.scope+'_blob/'+id);
    return r||new Response('Archivo no encontrado en este navegador',{status:404});
  })());
});
