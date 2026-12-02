// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-63f6abeaacbf
const VERSION = "atlas-63f6abeaacbf";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/arena-B_b41akL.js","assets/arena-D0Bzf24U.css","assets/aussehen-4NZ-mCJ6.js","assets/aussehen-DwSu-2-R.css","assets/bilddatei-CFWLbAsx.js","assets/codes-BrPXxTs7.js","assets/dauer-B2njCoAh.js","assets/effekte-BleOsHVK.js","assets/effekte-RQs9kxD_.css","assets/freunde-COnl228U.js","assets/freunde-DGmdejGb.css","assets/gebaeude-xpvmW5Em.js","assets/gemeinsam-Ax07VQta.js","assets/heute-DYjR0DO3.js","assets/heute-extras-DEl2Y9py.css","assets/heute-extras-HzBDcBR0.js","assets/heute-karten-ZDWSJBZT.js","assets/hintergruende-D3cQBgyM.js","assets/index-BDt-J9BD.css","assets/index-BhleAdyS.js","assets/karteikarten-Cm9zmdrn.js","assets/lernen-B3BjI9_L.css","assets/lernen-CJ6GpXCm.js","assets/lerntag-D16zHyE8.js","assets/lernzettel-BAo7RNTX.js","assets/mehr-DPAk-E7-.js","assets/mindmap-editor-PtNXSvkI.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDvmISrV.js","assets/mindmaps-k-P1ZASu.js","assets/minime-BNcN1yrR.js","assets/mitschrift-editor-BknrxlZ0.js","assets/mitschriften-CofLhsTR.js","assets/mitschriften-DVMG-zPu.css","assets/pdf-Dh2eByny.js","assets/planen-7MBvlNn_.js","assets/planen-CxzKYI0P.css","assets/rangliste-C6a8ik81.js","assets/reiter-D7_QzlmZ.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/suche-CDmUd8Q4.js","assets/taeglich-B3rXEl9V.css","assets/taeglich-BPzkgxqB.js","assets/taeglich-D4UOhWXs.js","assets/uebersichten-BUquwZgP.js","assets/uebersichten-D-DgyTQr.css","assets/vision-AlqppYi8.css","assets/vision-CI32zJsa.js","assets/welt-7QPwnyEZ.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
