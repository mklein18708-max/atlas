// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-545cd766e4ae
const VERSION = "atlas-545cd766e4ae";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-D0Bzf24U.css","assets/arena-DiC5DSda.js","assets/aussehen-BS-CunlE.js","assets/aussehen-DwSu-2-R.css","assets/bilddatei-CFWLbAsx.js","assets/codes-Bc4hbOMF.js","assets/dauer-B2njCoAh.js","assets/effekte-C5VUYuY_.js","assets/effekte-RQs9kxD_.css","assets/freunde-DGmdejGb.css","assets/freunde-DkPDRlbL.js","assets/gebaeude-Ca4xw6s7.js","assets/gemeinsam-mJfvKH6T.js","assets/heute-CeKMv3Q1.js","assets/heute-extras-C1G3i9II.js","assets/heute-extras-DEl2Y9py.css","assets/heute-karten-ZDWSJBZT.js","assets/hintergruende-D3cQBgyM.js","assets/index-BDt-J9BD.css","assets/index-DI6sek-g.js","assets/karteikarten-CcIrxKk4.js","assets/lernen-B3BjI9_L.css","assets/lernen-BFA6V4_7.js","assets/lerntag-DryduEUp.js","assets/lernzettel-BhTxOrM5.js","assets/mehr-CATqWFxl.js","assets/mindmap-editor-ClEeOonU.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-zfd0Od42.js","assets/minime-BD7qrcUl.js","assets/mitschrift-editor-z4YeUtKF.js","assets/mitschriften-CrxtpIJ1.js","assets/mitschriften-DVMG-zPu.css","assets/pdf-Dh2eByny.js","assets/planen-Bhnot_eS.js","assets/planen-CxzKYI0P.css","assets/rangliste-DZL-4yG5.js","assets/reiter-BFs4Uc3g.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/suche-7dWoGJBv.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-CR1ql1ZJ.js","assets/taeglich-DuY7JBa6.js","assets/uebersichten-41qDHqsM.js","assets/uebersichten-D-DgyTQr.css","assets/vision-AlqppYi8.css","assets/vision-D-aGsOOX.js","assets/welt-CXdWX6mv.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
