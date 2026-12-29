// 電波がなくても遊べるように、ゲームを端末にとっておく。新しい版は裏で受け取り、次にひらいた時から使う
const C = 'chill-build-app', F = ['./', 'icon.png', 'manifest.json'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(C).then((c) => c.addAll(F.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin) return;
  const key = r.mode === 'navigate' ? new URL('./', self.registration.scope).href : u.origin + u.pathname;
  const net = caches.open(C).then(async (c) => { const a = await fetch(key, { cache: 'no-cache' }); if (a.ok) await c.put(key, a.clone()); return a; });
  e.waitUntil(net.catch(() => {}));
  e.respondWith(caches.open(C).then((c) => c.match(key)).then((m) => m || net));
});
