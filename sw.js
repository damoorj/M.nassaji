/* سرویس‌ورکر: برنامه بعد از اولین باز شدن بدون اینترنت هم کار می‌کند */
var V="v5",C="hesabdari-block-"+V,ASSETS=["./","index.html","manifest.json","icon-192.png","icon-512.png","icon-180.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return Promise.all(ASSETS.map(function(a){return c.add(a).catch(function(){})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==C}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){
  var q=e.request;if(q.method!=="GET")return;
  var u=new URL(q.url);if(u.origin!==location.origin)return;
  e.respondWith(caches.open(C).then(function(c){
    return c.match(q,{ignoreSearch:true}).then(function(hit){
      var net=fetch(q).then(function(r){if(r&&r.ok)c.put(q,r.clone());return r}).catch(function(){return hit||(q.mode==="navigate"?c.match("index.html"):undefined)});
      return hit||net;
    });
  }));
});
