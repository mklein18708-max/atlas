// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-2f10651bf128
const VERSION = "atlas-2f10651bf128";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/ampel-Pi9uENuJ.js","assets/arena-D0Bzf24U.css","assets/arena-J4T2OAUs.js","assets/aussehen-Bs87UG52.js","assets/aussehen-DwSu-2-R.css","assets/bilddatei-CFWLbAsx.js","assets/codes-TrXRtm3J.js","assets/dauer-B2njCoAh.js","assets/effekte-RQs9kxD_.css","assets/effekte-l6re1lkA.js","assets/freunde-B1RKryrj.js","assets/freunde-DGmdejGb.css","assets/heute-DLP52uP_.js","assets/heute-extras-Bx0pznTL.css","assets/heute-extras-F4FiK93o.js","assets/hintergruende-DaSprk86.js","assets/index-N7U7QEVu.js","assets/index-qtA9bqLh.css","assets/karteikarten-Dir_Bhj_.js","assets/lernen-B3BjI9_L.css","assets/lernen-CUVxSjz8.js","assets/lernzettel-h8iSpAkl.js","assets/mehr-FDxISe79.js","assets/minime-CFyyCdbd.js","assets/mitschrift-editor-D_sKYZVI.js","assets/mitschriften-DVMG-zPu.css","assets/mitschriften-UEnZbJoN.js","assets/planen-CxzKYI0P.css","assets/planen-DBtVzC0y.js","assets/rangliste-Bz8mCjJf.js","assets/suche-BwZR2doG.js","assets/vision-AlqppYi8.css","assets/vision-Bu7O6Qvz.js","assets/welt-Breudp0S.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
