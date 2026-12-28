// ReisjeWinter2026 v2.9.1 — keeps the app and all place/guide data on the phone for offline use.
// Network first (so updates arrive), falling back to the saved copy when offline.
const CACHE = 'rw26-v2.9.1';
const CORE = ['./', 'index.html', 'style.css', 'app.js', 'data/trip.js', 'data/places.js', 'data/stays.js', 'data/transport.js',
  'data/winter.js', 'data/walks.js', 'data/history.js', 'data/halal.js', 'data/guides.js', 'data/cards.js', 'data/phrases.js', 'data/story.js', 'story-art.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; })
    .catch(() => caches.match(e.request).then(m => m || caches.match('index.html'))));
});
