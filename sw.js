// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-e2cbb3d4faf6
const VERSION = "atlas-e2cbb3d4faf6";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-D0Bzf24U.css","assets/arena-D0teW9Ds.js","assets/aussehen-BUxRJirk.js","assets/aussehen-DwSu-2-R.css","assets/bilddatei-CFWLbAsx.js","assets/codes-DbBaU5k6.js","assets/dauer-B2njCoAh.js","assets/effekte-CYkVgTfF.js","assets/effekte-RQs9kxD_.css","assets/freunde-DGmdejGb.css","assets/freunde-qGOrMWHt.js","assets/gebaeude-CNyPxcUw.js","assets/gemeinsam-j_hs6m4Z.js","assets/heute-bKzgvbHb.js","assets/heute-extras-Cb1hONNU.js","assets/heute-extras-DEl2Y9py.css","assets/heute-karten-ZDWSJBZT.js","assets/hintergruende-DaSprk86.js","assets/index-7SPZeV0x.css","assets/index-iUyJIOR7.js","assets/karteikarten-DUdnbHW2.js","assets/lernen-B3BjI9_L.css","assets/lernen-C_awP6O1.js","assets/lerntag-CRDslaJi.js","assets/lernzettel-BTHyvBe9.js","assets/mehr-FayWEFRt.js","assets/mindmap-editor-6DOW6NZP.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-TnMAwvDz.js","assets/minime-DvVsV1xV.js","assets/mitschrift-editor-silX3kWN.js","assets/mitschriften-DD6k6Q_u.js","assets/mitschriften-DVMG-zPu.css","assets/pdf-Dh2eByny.js","assets/planen-BoEeBVZk.js","assets/planen-CxzKYI0P.css","assets/rangliste-BT4yXb8S.js","assets/reiter-DlnJrtO8.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/suche-DZVxEXHf.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-Dz8ugkI0.js","assets/taeglich-q3wHeb-E.js","assets/uebersichten-D-DgyTQr.css","assets/uebersichten-D8FXvboA.js","assets/vision-AlqppYi8.css","assets/vision-DVtMBHzl.js","assets/welt-BYc3XbBs.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
