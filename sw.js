// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-1a324c4bb126
const VERSION = "atlas-1a324c4bb126";
const DATEIEN = ["./","apple-touch-icon.png","assets/aussehen-A1Tiklpg.js","assets/aussehen-DwSu-2-R.css","assets/heute-extras-BlnQB9Iv.css","assets/heute-extras-Drk6nWbA.js","assets/index-Cs4i1a9a.css","assets/index-DgRFCUqe.js","assets/karteikarten-CIiyy4Im.js","assets/lernen-BjgtydCH.js","assets/lernen-Dv-FXTJF.css","assets/lernzettel-s2NCIHjY.js","assets/minime-CYDK_LLk.js","assets/planen-DQfA2b_5.js","assets/suche-DfdLAGdG.js","assets/vision-BedcVHK9.css","assets/vision-DxkaGT6s.js","assets/welt-BGB20QR8.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
