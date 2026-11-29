// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-ff01eb257c21
const VERSION = "atlas-ff01eb257c21";
const DATEIEN = ["./","apple-touch-icon.png","assets/heute-extras-BlnQB9Iv.css","assets/heute-extras-BroEJ77S.js","assets/index-B6Z6Qcmt.js","assets/index-Cs4i1a9a.css","assets/karteikarten-Bw8jnN9f.js","assets/lernen-Dv-FXTJF.css","assets/lernen-tGLlpM3L.js","assets/lernzettel-D3GvJp8P.js","assets/minime-DG-JTD70.js","assets/planen-wSZegFVY.js","assets/suche-BHW446JL.js","assets/vision-BedcVHK9.css","assets/vision-CoxtRdf0.js","assets/welt-CeDZ2IEy.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(DATEIEN.map((d) => new Request(d, { cache: 'reload' })))));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('atlas-') && n !== VERSION).map((n) => caches.delete(n)))).then(() => self.clients.claim()));
});
// Stilles Update: Atlas sagt Bescheid, wenn der neue Stand übernommen werden darf (nur auf dem Anmeldebildschirm).
self.addEventListener('message', (e) => { if (e.data === 'aktivieren') self.skipWaiting(); });
self.addEventListener('fetch', (e) => {
  const anfrage = e.request;
  if (anfrage.method !== 'GET' || new URL(anfrage.url).origin !== self.location.origin) return;
  if (anfrage.mode === 'navigate') {
    e.respondWith(caches.open(VERSION).then((c) => c.match('./', { ignoreVary: true })).then((r) => r || fetch(anfrage)));
    return;
  }
  e.respondWith(caches.match(anfrage, { ignoreSearch: true, ignoreVary: true }).then((r) => r || fetch(anfrage)));
});
