// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-b6308141b734
const VERSION = "atlas-b6308141b734";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/ampel-bXNRHSar.js","assets/aussehen-Bg-lbmaY.js","assets/aussehen-DwSu-2-R.css","assets/dauer-B2njCoAh.js","assets/effekte-46ZIArnt.css","assets/effekte-Cio0MkjV.js","assets/heute-CVW00PWf.js","assets/heute-extras-4b8ERpCd.js","assets/heute-extras-C2rKKci-.css","assets/index-C2e14JKT.css","assets/index-Cp-DgY7n.js","assets/karteikarten-CZFRXPFf.js","assets/lernen-Dv-FXTJF.css","assets/lernen-vtUm6MYy.js","assets/lernzettel-daGy7RY0.js","assets/mehr-CFlQKfhA.js","assets/minime-CgJFN56f.js","assets/planen-OTgXYGiz.js","assets/rangliste-Cr_8lYLX.js","assets/suche-Co3GZKnC.js","assets/vision-BedcVHK9.css","assets/vision-DWdjmIE3.js","assets/welt-BxT1QVWF.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
