/* So'z Galaktikasi — service worker: ilovani telefonga o'rnatish va internetsiz ochish uchun */
const V = 'sg-v23';
const SHELL = ['./', './index.html', './manifest.json', './logo.svg', './pro.js?v=13', './sync.js?v=2', './shadow.js?v=2','./learn.js?v=4','./master.js?v=3','./cinema.js?v=1','./kino.js?v=1', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
// Bir marta yuklab, keyin keshdan olinadigan tashqi fayllar (shriftlar, kutubxonalar, OCR modeli, so'z audiolari)
const CACHE_FIRST = /fonts\.(googleapis|gstatic)\.com|cdn\.jsdelivr\.net|unpkg\.com|tessdata|api\.dictionaryapi\.dev\/media/;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    // Ilovaning o'zi: avval internetdan (yangilanish uchun), bo'lmasa keshdan
    e.respondWith(fetch(req).then(r => { const c = r.clone(); caches.open(V).then(x => x.put(req, c)); return r; })
      .catch(() => caches.match(req).then(r => r || caches.match('./index.html'))));
    return;
  }
  if (CACHE_FIRST.test(req.url)) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
      if (r.ok || r.type === 'opaque') { const c = r.clone(); caches.open(V).then(x => x.put(req, c)); }
      return r;
    })));
  }
});
