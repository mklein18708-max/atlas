// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-6bf9aae7d5c5
const VERSION = "atlas-6bf9aae7d5c5";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/ampel-ryVqXInu.js","assets/arena-D0Bzf24U.css","assets/arena-DVgDpOJU.js","assets/aussehen-DPYkRH_t.js","assets/aussehen-DwSu-2-R.css","assets/bilddatei-CFWLbAsx.js","assets/codes-Cmr1QaZF.js","assets/dauer-B2njCoAh.js","assets/effekte-BkFK7oVJ.js","assets/effekte-RQs9kxD_.css","assets/freunde-9ZWp-PuX.js","assets/freunde-DGmdejGb.css","assets/heute-Buvm5tPJ.js","assets/heute-extras-BjflNfxP.js","assets/heute-extras-Bx0pznTL.css","assets/hintergruende-DaSprk86.js","assets/index-BE0VoBGZ.js","assets/index-qtA9bqLh.css","assets/karteikarten-DsRKLnK_.js","assets/lernen-B3BjI9_L.css","assets/lernen-t1bz5e0V.js","assets/lernzettel-Dq49TJj2.js","assets/mehr-CfPpdK9y.js","assets/minime-CJFokzFt.js","assets/mitschrift-editor-COEv2UjU.js","assets/mitschriften-CRhs-6r6.js","assets/mitschriften-DVMG-zPu.css","assets/planen-CxzKYI0P.css","assets/planen-D-TSdIbQ.js","assets/rangliste-nUy-YImL.js","assets/suche-DFDVBI31.js","assets/vision-AlqppYi8.css","assets/vision-DND1xIW3.js","assets/welt-C5fQP27-.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
