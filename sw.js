// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-ae1f7ae8394e
const VERSION = "atlas-ae1f7ae8394e";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-CyKkqw6I.js","assets/arena-D0Bzf24U.css","assets/aussehen-DwSu-2-R.css","assets/aussehen-_vbomI4w.js","assets/bilddatei-CFWLbAsx.js","assets/business-CsBPBuAO.css","assets/business-DKnVZ_8O.js","assets/codes-DxfJhhPV.js","assets/dauer-B2njCoAh.js","assets/effekte-Bs5JlaM5.js","assets/effekte-RQs9kxD_.css","assets/freunde-BFonQJCm.js","assets/freunde-DGmdejGb.css","assets/gebaeude-NxnefFNj.js","assets/gemeinsam-DivWYBfq.js","assets/heute-DKQOQQsM.js","assets/heute-extras-D0bTXd0n.js","assets/heute-extras-DEl2Y9py.css","assets/heute-karten-ZDWSJBZT.js","assets/hintergruende-D3cQBgyM.js","assets/index-BDt-J9BD.css","assets/index-FhxI6SF7.js","assets/karteikarten-DZxdv05F.js","assets/lernen-B3BjI9_L.css","assets/lernen-Rs9967Rw.js","assets/lerntag-BoFtZAF1.js","assets/lernzettel-DIGhHJzk.js","assets/mehr-R-NwAZ7I.js","assets/mehr-yxb1bgEG.css","assets/mindmap-editor-CnYxFu8s.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-BFdJppNv.js","assets/mindmaps-DDvmISrV.js","assets/minime-CX4sUzId.js","assets/mitschrift-editor-DyQrJ6Ri.js","assets/mitschriften-D7yBR1ry.js","assets/mitschriften-DVMG-zPu.css","assets/pdf-Dh2eByny.js","assets/planen-CkGP3wxH.js","assets/planen-CxzKYI0P.css","assets/rangliste-k3nA3cu7.js","assets/reiter-DsAiebN3.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/stadt-Crg5C5l6.js","assets/stadt-rdyMMqJa.css","assets/suche-Bj4VOsCh.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-BU7R_SxI.js","assets/taeglich-C-qjmU0Q.js","assets/uebersichten-B5GVR5NP.js","assets/uebersichten-D-DgyTQr.css","assets/vision-AlqppYi8.css","assets/vision-DXvKQ-uT.js","assets/welt-Czs4i347.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
