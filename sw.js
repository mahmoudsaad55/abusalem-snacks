var C='abusalem-v2';
self.addEventListener('install',function(e){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==C}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  var u=new URL(e.request.url);
  if(u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(function(r){
    var c=r.clone();caches.open(C).then(function(k){k.put(e.request,c)});return r;
  }).catch(function(){return caches.match(e.request).then(function(r){return r||caches.match('./index.html')})}));
});
