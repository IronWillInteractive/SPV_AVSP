/* Speedverse Light — Safe Network-First Service Worker (v1.2.5) */
const CACHE = 'spv-avsp-v1.2.5';
const SHELL = ['./', './index.html', './manifest.json?v=1.2.5', './app-icon-512.png', './favicon-32.png', './favicon.ico', './dlc_new_liberty.js'];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  const isDoc = req.mode === 'navigate' || /\.(html?|js|json)$/i.test(url.pathname);
  if (isDoc) {
    e.respondWith(
      fetch(req).then(res => {
        if (res && res.ok) { const cl = res.clone(); caches.open(CACHE).then(c => c.put(req, cl)); }
        return res;
      }).catch(() => caches.match(req).then(r => r || caches.match('./index.html')))
    );
    return;
  }
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res && res.ok && /\.(png|jpg|jpeg|webp|ico|mp3|ogg|wav)$/i.test(url.pathname)) {
        const cl = res.clone(); caches.open(CACHE).then(c => c.put(req, cl));
      }
      return res;
    }))
  );
});
