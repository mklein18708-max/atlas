// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-72650332f421
const VERSION = "atlas-72650332f421";
const DATEIEN = ["./","apple-touch-icon.png","assets/heute-extras-ZQvQoXc7.js","assets/index-BzKc9pZv.css","assets/index-WFmLBn74.js","assets/karteikarten-Cs7ce1dS.js","assets/lernen-DuBE1s3E.js","assets/lernzettel-Chl-uoOB.js","assets/minime-nLh8YmND.js","assets/planen-Bp0UW6IC.js","assets/suche-C6VfL4_7.js","assets/welt-B3OYxkn7.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
