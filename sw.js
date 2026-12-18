// Ukládá aplikaci do iPhonu, aby se otevírala rychle. Data se vždy načítají ze serveru.
var VERZE = 'poukazy-v1';
var SOUBORY = ['./', 'index.html', 'config.js', 'jsQR.js', 'manifest.webmanifest', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(VERZE).then(function (c) { return c.addAll(SOUBORY); })); self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (x) { return x !== VERZE; }).map(function (x) { return caches.delete(x); })); })); self.clients.claim(); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  // nejdřív síť (aby byly vidět změny), bez internetu uložená verze
  e.respondWith(fetch(e.request).then(function (r) { var k = r.clone(); caches.open(VERZE).then(function (c) { c.put(e.request, k); }); return r; }).catch(function () { return caches.match(e.request); }));
});
