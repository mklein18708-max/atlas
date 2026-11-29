// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-65becbed48a9
const VERSION = "atlas-65becbed48a9";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/ampel-hh7EdqO5.js","assets/arena-B2fh70I7.js","assets/arena-D0Bzf24U.css","assets/aussehen-BaCzuSRa.js","assets/aussehen-DwSu-2-R.css","assets/bilddatei-CFWLbAsx.js","assets/codes-D0LNGcYJ.js","assets/dauer-B2njCoAh.js","assets/effekte-DkiIOSFi.js","assets/effekte-RQs9kxD_.css","assets/heute-BPAmIEBv.js","assets/heute-extras-D9_c59yi.js","assets/heute-extras-_zZc6-9q.css","assets/hintergruende-DaSprk86.js","assets/index-BxWt4RAh.css","assets/index-DQSXrJjM.js","assets/karteikarten-g1pHy3qb.js","assets/lernen-B3BjI9_L.css","assets/lernen-D6SyGPYt.js","assets/lernzettel-ruawSlIk.js","assets/mehr-DMfZZO12.js","assets/minime-CP_hJLdv.js","assets/mitschrift-editor-Dgv-BweI.js","assets/mitschriften-DSIFIUMu.js","assets/mitschriften-DVMG-zPu.css","assets/planen-Cs8PjpJ0.js","assets/planen-CxzKYI0P.css","assets/rangliste-DU9oAwZq.js","assets/suche-Cpn5Zv3C.js","assets/vision-AlqppYi8.css","assets/vision-bGH3EAGh.js","assets/welt-DxkKIl-A.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
