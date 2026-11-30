// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-9d2ada67ae44
const VERSION = "atlas-9d2ada67ae44";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/ampel-LcSo9TPN.js","assets/arena-C3FVSBy1.js","assets/arena-D0Bzf24U.css","assets/aussehen-DwSu-2-R.css","assets/aussehen-aUyTwoay.js","assets/bilddatei-CFWLbAsx.js","assets/codes-M7ByLERE.js","assets/dauer-B2njCoAh.js","assets/effekte-DSZj_X--.js","assets/effekte-RQs9kxD_.css","assets/freunde-B4r8D3ei.js","assets/freunde-DGmdejGb.css","assets/heute-BGH279fs.js","assets/heute-extras-Bx0pznTL.css","assets/heute-extras-KmTxBSQD.js","assets/hintergruende-DaSprk86.js","assets/index-DEAgL2Jl.js","assets/index-qtA9bqLh.css","assets/karteikarten-BaeSwmEN.js","assets/lernen-B3BjI9_L.css","assets/lernen-CJOKFzoH.js","assets/lernzettel-B5SyNquA.js","assets/mehr-EpAdZgeF.js","assets/mindmap-editor-CocuHxzY.js","assets/mindmaps-B3SH9n-a.css","assets/mindmaps-DDU-qoxM.js","assets/mindmaps-DDvmISrV.js","assets/minime-DlAj5AfH.js","assets/mitschrift-editor-Bqhv59aF.js","assets/mitschriften-Cn0hwMpY.js","assets/mitschriften-DVMG-zPu.css","assets/pdf-Dh2eByny.js","assets/planen-B89vZ2pU.js","assets/planen-CxzKYI0P.css","assets/rangliste-C0K7QqS7.js","assets/suche-BiDrUU-2.js","assets/vision-AlqppYi8.css","assets/vision-Bjr3lJJL.js","assets/welt-9zLQEVX_.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
