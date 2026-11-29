// Service Worker von Atlas, automatisch erzeugt (scripts/service-worker.mjs). Stand: atlas-a59f0137fe37
const VERSION = "atlas-a59f0137fe37";
const DATEIEN = ["./","apple-touch-icon.png","assets/abzeichen-COqtkJEH.js","assets/ampel-BC9Ywok9.js","assets/aussehen-DwSu-2-R.css","assets/aussehen-SzJK2L-d.js","assets/bilddatei-CFWLbAsx.js","assets/codes-Cj1FRaJG.js","assets/dauer-B2njCoAh.js","assets/effekte-46ZIArnt.css","assets/effekte-CeFah7gw.js","assets/heute-CYTRtLNO.js","assets/heute-extras-Bg4Gsr6d.js","assets/heute-extras-_zZc6-9q.css","assets/hintergruende-Dak7GRXl.js","assets/index-BJEC6q3k.js","assets/index-CNDTfdIR.css","assets/karteikarten-CDSjDWLG.js","assets/lernen-Bjgr6adu.js","assets/lernen-pQWi0MpW.css","assets/lernzettel-DN-p_5UH.js","assets/mehr-F9s6O75N.js","assets/minime-dxds61Xm.js","assets/mitschrift-editor-1JSsqr7e.js","assets/mitschriften-CGiFkueA.js","assets/mitschriften-CqZCzkov.css","assets/planen-BCi5oqgE.css","assets/planen-CcVV_ak8.js","assets/rangliste-D2_XG55r.js","assets/suche-Et6uNnp4.js","assets/vision-BedcVHK9.css","assets/vision-T7nuradr.js","assets/welt-aQR01EqN.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.webmanifest"];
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
