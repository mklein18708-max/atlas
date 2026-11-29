// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-a27a80dabd58
const VERSION = "atlas-a27a80dabd58";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/ampel-BA1fismj.js","assets/arena-BbqGKFEm.js","assets/arena-D0Bzf24U.css","assets/aussehen-Bkl38SzT.js","assets/aussehen-DwSu-2-R.css","assets/bilddatei-CFWLbAsx.js","assets/codes-CgRE0HON.js","assets/dauer-B2njCoAh.js","assets/effekte-CFhnaWiS.js","assets/effekte-RQs9kxD_.css","assets/heute-bOvqqOim.js","assets/heute-extras-DLvFb58P.js","assets/heute-extras-_zZc6-9q.css","assets/hintergruende-DaSprk86.js","assets/index-BxWt4RAh.css","assets/index-DaYgOzQW.js","assets/karteikarten-ed6zyvhp.js","assets/lernen-B3BjI9_L.css","assets/lernen-DUHwlmuE.js","assets/lernzettel-DMssYxmd.js","assets/mehr-DuBx3g1Y.js","assets/minime-0E1YK1NP.js","assets/mitschrift-editor-zhrsLthV.js","assets/mitschriften-CPl1XOmD.js","assets/mitschriften-DC8ni1gb.css","assets/planen-CxzKYI0P.css","assets/planen-V9Y_jVWT.js","assets/rangliste-DDFbBnfy.js","assets/suche-ChQVRoJQ.js","assets/vision-AlqppYi8.css","assets/vision-DAABXQgr.js","assets/welt-lQ7SB6cT.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
