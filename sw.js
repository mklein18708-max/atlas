// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-6cc0b085751c
const VERSION = "atlas-6cc0b085751c";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/ampel-CcqM3w1B.js","assets/arena-D0Bzf24U.css","assets/arena-QlCHZQaE.js","assets/aussehen-C5S0PUYN.js","assets/aussehen-DwSu-2-R.css","assets/bilddatei-CFWLbAsx.js","assets/codes-BLF-eObE.js","assets/dauer-B2njCoAh.js","assets/effekte-RQs9kxD_.css","assets/effekte-xOIBNl88.js","assets/freunde-CA4A1FMa.js","assets/freunde-DGmdejGb.css","assets/heute-Byyw9PBD.js","assets/heute-extras-Bx0pznTL.css","assets/heute-extras-D_CF0j3i.js","assets/hintergruende-DaSprk86.js","assets/index-BvpnSBNj.js","assets/index-qtA9bqLh.css","assets/karteikarten-QSt1Ujui.js","assets/lernen-B3BjI9_L.css","assets/lernen-Do1ZR2Hs.js","assets/lernzettel-Rjoddses.js","assets/mehr-DOiaTz69.js","assets/minime-CsaoS1U0.js","assets/mitschrift-editor-C-yPH0Ep.js","assets/mitschriften-Bn5U4gCP.js","assets/mitschriften-DVMG-zPu.css","assets/planen-CxzKYI0P.css","assets/planen-DlXZCJry.js","assets/rangliste-C488wcqS.js","assets/suche-DOoXZOkj.js","assets/vision-AlqppYi8.css","assets/vision-C3A_Aw1e.js","assets/welt-M2DI9hdT.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
