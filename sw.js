// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-9bfda37d9389
const VERSION = "atlas-9bfda37d9389";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/ampel-D3vJiqwR.js","assets/arena-D0Bzf24U.css","assets/arena-J9temCmM.js","assets/aussehen-DNIUq4Ka.js","assets/aussehen-DwSu-2-R.css","assets/bilddatei-CFWLbAsx.js","assets/codes-C2kAio58.js","assets/dauer-B2njCoAh.js","assets/effekte-BhV1Cb1c.js","assets/effekte-RQs9kxD_.css","assets/heute-BA-30p6X.js","assets/heute-extras-BFL9reWp.js","assets/heute-extras-_zZc6-9q.css","assets/hintergruende-DaSprk86.js","assets/index-BxWt4RAh.css","assets/index-CFNf33tT.js","assets/karteikarten-BI5BtnDn.js","assets/lernen-B3BjI9_L.css","assets/lernen-CA7wVfiO.js","assets/lernzettel-B6K6vO8v.js","assets/mehr-DACJ8QXH.js","assets/minime-BW9WS-Qg.js","assets/mitschrift-editor-Bc9GNfAP.js","assets/mitschriften-BIJoajPX.css","assets/mitschriften-Be88Bh7b.js","assets/planen-CxzKYI0P.css","assets/planen-DT9frMCt.js","assets/rangliste-CLO4lso-.js","assets/suche-BexcOHiz.js","assets/vision-AlqppYi8.css","assets/vision-_iK5JCVP.js","assets/welt-BzPPTo1S.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
